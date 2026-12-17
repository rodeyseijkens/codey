let quitHandler: (() => void) | null = null;
let restartHandler: (() => void) | null = null;
let suspendHandler: (() => Promise<void>) | null = null;
let resumeHandler: (() => Promise<void>) | null = null;

export function setQuitHandler(fn: () => void): void {
  quitHandler = fn;
}

export function setRestartHandler(fn: () => void): void {
  restartHandler = fn;
}

export function setEditorHandlers(handlers: {
  resume: () => Promise<void>;
  suspend: () => Promise<void>;
}): void {
  suspendHandler = handlers.suspend;
  resumeHandler = handlers.resume;
}

export async function suspendForEditor(): Promise<void> {
  await suspendHandler?.();
}

export async function resumeFromEditor(): Promise<void> {
  await resumeHandler?.();
}

export function restart(): void {
  restartHandler?.();
}

export function quit(): void {
  if (quitHandler) {
    quitHandler();
  } else {
    process.exit(0);
  }
}
