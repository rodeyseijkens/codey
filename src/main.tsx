import { type CliRenderer, createCliRenderer } from "@opentui/core";
import { createDefaultOpenTuiKeymap } from "@opentui/keymap/opentui";
import { createRoot } from "@opentui/react";
import { Command } from "commander";

import { loadConfig } from "./config";
import { captureTurnBaseline } from "./herdr/agent";
import { runHerdrAction } from "./herdr/cli";
import { isHerdrPlugin } from "./herdr/env";
import { registerAppLayers } from "./keymap/layers";
import { validateKeybindings } from "./keymap/validation";
import { buildRuntime, type Runtime } from "./runtime";
import { refresh } from "./state/actions/core";
import {
  setEditorHandlers,
  setQuitHandler,
  setRestartHandler,
} from "./state/lifecycle";
import { AppStore, getStore, setStore } from "./state/store";
import { closeRenderer, openControllingTty } from "./terminal";
import type { LoaderMode } from "./types";
import { parseDiffMode, parseSidebarView } from "./types";
import { App } from "./ui/app";
import { resolveThemeAsync } from "./ui/theme/resolve";
import { startWatcher } from "./watch";

const VERSION = "0.6.0"; // x-release-please-version

type CliFlags = {
  mode?: string;
  tabWidth?: string;
  theme?: string;
  view?: string;
  watch?: boolean;
};
type RunOptions = {
  a?: string;
  b?: string;
  flags: CliFlags;
  mode: LoaderMode;
  patchInput?: string;
  rev?: string;
};

let renderer: CliRenderer | null = null;
let controllingTty: ReturnType<typeof openControllingTty> | null = null;
let stopWatcher: (() => void) | null = null;
let sessionOpts: RunOptions | null = null;
let disposeLayers: (() => void) | null = null;
let keymapRef: ReturnType<typeof createDefaultOpenTuiKeymap> | null = null;

async function readAllStdin(): Promise<string> {
  if (process.stdin.isTTY) {
    return "";
  }
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function startSession(opts: RunOptions): Promise<void> {
  const store = getStore();
  store.set({ fatalError: null });

  const cfgRes = await loadConfig();
  if (!cfgRes.ok) {
    store.set({ fatalError: `${cfgRes.error} — fix and press r to retry` });
    return;
  }
  const { config } = cfgRes;

  const keymap = keymapRef;
  if (!keymap) {
    store.set({ fatalError: "keymap not initialized — press r to retry" });
    return;
  }

  const validation = validateKeybindings(keymap, config.keybindings);
  if (!validation.ok) {
    const msg = validation.errors.map((e) => e.message).join("; ");
    store.set({
      fatalError: `keybindings invalid: ${msg} — fix ${cfgRes.path} and press r to retry`,
    });
    return;
  }

  if (disposeLayers) {
    disposeLayers();
    disposeLayers = null;
  }
  disposeLayers = registerAppLayers(keymap, store, config.keybindings);

  const themeId = opts.flags.theme ?? config.theme;
  // Any Shiki theme id is loadable, not just the ones in codey's catalog, so
  // resolve the requested theme before the first render reads the colors.
  await resolveThemeAsync(themeId, null);

  store.set({
    commitFileView: config.commitFilesView,
    commitHeight: config.commitHeight,
    editor: config.editor?.trim() || null,
    gutterSign: config.gutterSign,
    ignoreFiles: config.ignoreFiles,
    layoutMode: parseDiffMode(opts.flags.mode) ?? config.mode,
    lineNumbers: config.lineNumbers,
    sidebarView: parseSidebarView(opts.flags.view) ?? config.changesFileView,
    sidebarWidth: config.sidebarWidth,
    tabWidth: opts.flags.tabWidth
      ? Number.parseInt(opts.flags.tabWidth, 10)
      : config.tabWidth,
    theme: themeId,
  });

  let runtime: Runtime;
  try {
    runtime = await buildRuntime({
      a: opts.a,
      b: opts.b,
      ignoreFiles: config.ignoreFiles,
      mode: opts.mode,
      patchInput: opts.patchInput,
      rev: opts.rev,
    });
  } catch (err) {
    store.set({
      fatalError: `${err instanceof Error ? err.message : String(err)} — press r to retry`,
    });
    return;
  }

  store.set({
    ignoreFiles: config.ignoreFiles,
    load: runtime.load,
    loaderMode: runtime.mode,
    repoRoot: runtime.repoRoot ?? process.cwd(),
    stagingEnabled: runtime.stagingEnabled,
  });

  if (stopWatcher) {
    stopWatcher();
    stopWatcher = null;
  }
  const wantWatch =
    (opts.flags.watch || config.watch) &&
    runtime.gitDir !== null &&
    runtime.repoRoot !== null;
  if (wantWatch && runtime.gitDir && runtime.repoRoot) {
    stopWatcher = startWatcher({
      gitDir: runtime.gitDir,
      onChange: () => {
        void refresh();
      },
      root: runtime.repoRoot,
    });
    store.set({ watchActive: true });
  } else {
    store.set({ watchActive: false });
  }

  if (isHerdrPlugin()) {
    void captureTurnBaseline();
  }

  await refresh();
}

/** Restore the terminal, release the tty, and exit. */
async function shutdown(): Promise<void> {
  stopWatcher?.();
  if (renderer) {
    await closeRenderer(renderer);
  }
  controllingTty?.input.destroy();
  controllingTty?.output.destroy();
  process.exit(0);
}

async function boot(opts: RunOptions): Promise<void> {
  setStore(new AppStore());

  const isPipedStdin = !process.stdin.isTTY;
  const rendererConfig: Parameters<typeof createCliRenderer>[0] = {
    exitOnCtrlC: false,
    useMouse: true,
  };
  if (isPipedStdin && (opts.mode === "pager" || opts.mode === "patch")) {
    controllingTty = openControllingTty();
    rendererConfig.stdin = controllingTty.input;
    rendererConfig.stdout = controllingTty.output;
  }

  renderer = await createCliRenderer(rendererConfig);
  setEditorHandlers({
    resume: async () => {
      await renderer?.resume();
    },
    suspend: async () => {
      await renderer?.suspend();
    },
  });
  setQuitHandler(() => {
    void shutdown();
  });

  keymapRef = createDefaultOpenTuiKeymap(renderer);

  const root = createRoot(renderer);
  root.render(<App keymap={keymapRef} />);

  sessionOpts = opts;
  setRestartHandler(() => {
    if (sessionOpts) {
      void startSession(sessionOpts);
    }
  });

  await startSession(opts);
}

const program = new Command();

program
  .name("codey")
  .description(
    "review-first git TUI: staged + changes viewer with transient comments",
  )
  .version(VERSION, "-v, --version");

function addCommonFlags(cmd: Command): Command {
  return cmd
    .option("--watch", "watch git index and working tree for changes")
    .option("--mode <mode>", "layout mode: split | stack | auto")
    .option("--theme <theme>", "color theme id or auto (see docs/themes.md)")
    .option("--tab-width <n>", "tab width for diff rendering")
    .option("--view <view>", "changes pane view: tree | list");
}

addCommonFlags(
  program
    .command("diff", { isDefault: true })
    .description("review staged + unstaged changes (default)"),
)
  .argument("[a]", "first ref or path (with [b], switches to two-file diff)")
  .argument("[b]", "second ref or path")
  .action(
    async (a: string | undefined, b: string | undefined, flags: CliFlags) => {
      const opts: RunOptions =
        a && b ? { a, b, flags, mode: "twoFile" } : { flags, mode: "diff" };
      await boot(opts);
    },
  );

addCommonFlags(
  program
    .command("show")
    .description("show the diff of a revision (read-only)"),
)
  .argument("<rev>", "revision to show (e.g. HEAD, HEAD~2, a commit sha)")
  .action(async (rev: string, flags: CliFlags) => {
    await boot({ flags, mode: "show", rev });
  });

addCommonFlags(
  program.command("patch").description("render a patch from a file or stdin"),
)
  .argument("[input]", "patch file path, or '-' for stdin")
  .action(async (input: string | undefined, flags: CliFlags) => {
    let patchInput: string;
    if (!input || input === "-") {
      patchInput = await readAllStdin();
    } else {
      patchInput = await Bun.file(input).text();
    }
    await boot({ flags, mode: "patch", patchInput });
  });

addCommonFlags(
  program
    .command("pager")
    .description("act as a diff pager (reads diff from stdin)"),
).action(async (flags: CliFlags) => {
  const patchInput = await readAllStdin();
  await boot({ flags, mode: "pager", patchInput });
});

program
  .command("herdr")
  .description("run a headless herdr plugin action (used by herdr-plugin.toml)")
  .argument("<action>", "action to run: toggle | open | close | auto-open")
  .action(async (action: string) => {
    await runHerdrAction(action);
  });

void program.parseAsync(process.argv);
