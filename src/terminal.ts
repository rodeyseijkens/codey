import { openSync } from "node:fs";
import { ReadStream, WriteStream } from "node:tty";

/** Upper bound on waiting for the renderer to restore the terminal on quit. */
const CLOSE_TIMEOUT_MS = 500;

type ClosableRenderer = {
  readonly closed: Promise<void>;
  destroy: () => void;
};

/**
 * Streams on the controlling terminal, for when stdin carries piped input
 * (`git diff | codey pager`). They have to be tty streams: OpenTUI puts the
 * terminal into raw mode through `stdin.setRawMode` and sizes the screen from
 * `stdout.columns`/`rows`. A plain fs stream has neither, so the terminal
 * stays line-buffered and keys only arrive after Enter.
 */
export function openControllingTty(): {
  input: ReadStream;
  output: WriteStream;
} {
  return {
    input: new ReadStream(openSync("/dev/tty", "r")),
    output: new WriteStream(openSync("/dev/tty", "w")),
  };
}

/**
 * Destroy the renderer and wait for it to restore the terminal (leave the
 * alternate screen, disable mouse reporting, show the cursor), so a following
 * `process.exit` does not cut the restore short. Never throws, and gives up
 * after `timeoutMs` so quitting cannot hang.
 */
export async function closeRenderer(
  renderer: ClosableRenderer,
  timeoutMs = CLOSE_TIMEOUT_MS,
): Promise<void> {
  try {
    renderer.destroy();
  } catch {
    // Already torn down or half-initialised; the timeout below still bounds the wait.
  }
  const { promise: timeout, resolve } = Promise.withResolvers<void>();
  const timer = setTimeout(resolve, timeoutMs);
  try {
    await Promise.race([renderer.closed.catch(() => undefined), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
