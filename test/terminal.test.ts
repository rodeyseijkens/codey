import { closeRenderer } from "../src/terminal";
import { expect, test } from "bun:test";

test("closeRenderer destroys the renderer and waits until it has closed", async () => {
  const closed = Promise.withResolvers<void>();
  const events: string[] = [];
  const done = closeRenderer({
    closed: closed.promise,
    destroy: () => events.push("destroy"),
  }).then(() => events.push("returned"));

  await Bun.sleep(0);
  expect(events).toEqual(["destroy"]);

  closed.resolve();
  await done;
  expect(events).toEqual(["destroy", "returned"]);
});

test("closeRenderer gives up when the renderer never closes", async () => {
  const neverCloses = new Promise<void>(() => undefined);
  await expect(
    closeRenderer({ closed: neverCloses, destroy: () => undefined }, 10),
  ).resolves.toBeUndefined();
});

test("closeRenderer swallows a throwing destroy and a rejected close", async () => {
  const closed = Promise.withResolvers<void>();
  closed.reject(new Error("terminal gone"));
  await expect(
    closeRenderer({
      closed: closed.promise,
      destroy: () => {
        throw new Error("already destroyed");
      },
    }),
  ).resolves.toBeUndefined();
});
