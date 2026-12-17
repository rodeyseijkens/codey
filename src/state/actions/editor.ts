import { existsSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { parse } from "shell-quote";

import { TOAST_KINDS } from "../../types";
import { resumeFromEditor, suspendForEditor } from "../lifecycle";
import { getStore, type Store } from "../store";
import { refresh } from "./core";

const DEFAULT_EDITOR = "vi";

function parseEditorCommand(raw: string): string[] {
  const tokens: string[] = [];
  for (const token of parse(raw)) {
    if (typeof token !== "string") {
      break;
    }
    tokens.push(token);
  }
  return tokens;
}

/**
 * Editor argv from config `editor`, then $VISUAL / $EDITOR, falling back to vi.
 * Non-string shell tokens (pipes, redirects) terminate the argv.
 */
export function editorCommand(override?: string | null): string[] {
  const configured = override?.trim();
  const visual = process.env.VISUAL?.trim();
  const editor = process.env.EDITOR?.trim();
  const raw = configured || visual || editor || DEFAULT_EDITOR;
  const tokens = parseEditorCommand(raw);
  return tokens.length > 0 ? tokens : [DEFAULT_EDITOR];
}

/** Worktree-relative path of the file under the current focus, or null. */
export function resolveEditTarget(store: Store): string | null {
  const state = store.getState();
  if (state.focus === "commits") {
    const row = store.commitCursorRow();
    if (row?.kind === "file") {
      return row.path;
    }
    return state.commitView?.file.path ?? null;
  }
  if (state.focus === "sidebar") {
    const sel = state.selection;
    if (sel?.kind === "file") {
      return store.changeset(sel.scope)?.files[sel.index]?.path ?? null;
    }
    return null;
  }
  return store.selectedFile()?.file.path ?? null;
}

/**
 * Open the file under the current focus in $EDITOR on the same TTY: suspend
 * the renderer (leaving the alt screen), run the editor, then resume and
 * refresh. Mirrors lazygit's behavior.
 */
export async function editFocusedFile(): Promise<void> {
  const store = getStore();
  const state = store.getState();
  if (state.editorBusy) {
    return;
  }
  if (!state.repoRoot) {
    store.showToast(
      TOAST_KINDS.info,
      "no git repository — cannot open the editor",
    );
    return;
  }
  const path = resolveEditTarget(store);
  if (!path) {
    store.showToast(TOAST_KINDS.info, "no file in focus");
    return;
  }
  const abs = isAbsolute(path) ? path : join(state.repoRoot, path);
  if (!existsSync(abs)) {
    store.showToast(TOAST_KINDS.error, `${path} is not in the working tree`);
    return;
  }

  const cmd = editorCommand(state.editor);
  store.set({ editorBusy: true });
  try {
    await suspendForEditor();
  } catch (err) {
    // A suspend that fails late has already halted rendering and paused
    // input; resuming brings them back. When nothing was suspended, resume
    // rejects too, which is expected and not worth a second toast.
    try {
      await resumeFromEditor();
    } catch {
      // Expected when nothing was suspended. Either way the suspend failure
      // below is the error worth showing.
    }
    store.set({ editorBusy: false });
    store.showToast(
      TOAST_KINDS.error,
      `cannot leave the screen for the editor: ${describeError(err)}`,
    );
    return;
  }
  await runEditor(store, cmd, abs, state.repoRoot);
  try {
    await resumeFromEditor();
  } catch (err) {
    store.showToast(
      TOAST_KINDS.error,
      `failed to restore the screen: ${describeError(err)}`,
    );
  }
  store.set({ editorBusy: false });
  await refresh();
}

function describeError(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/** Run the editor on the inherited TTY. Never throws: failures become toasts. */
async function runEditor(
  store: Store,
  cmd: string[],
  filePath: string,
  cwd: string,
): Promise<void> {
  try {
    const proc = Bun.spawn([...cmd, filePath], {
      cwd,
      env: process.env,
      stdio: ["inherit", "inherit", "inherit"],
    });
    const exitCode = await proc.exited;
    if (exitCode !== 0) {
      store.showToast(
        TOAST_KINDS.error,
        `${cmd[0] ?? "editor"} exited with code ${exitCode}`,
      );
    }
  } catch (err) {
    store.showToast(
      TOAST_KINDS.error,
      `failed to open editor: ${describeError(err)}`,
    );
  }
}
