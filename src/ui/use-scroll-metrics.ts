import { type RefObject, useEffect, useState } from "react";
import type { ScrollBoxRenderable } from "@opentui/core";

export type ScrollMetrics = {
  scrollTop: number;
  viewportHeight: number;
};

/** Call `onChange` now and whenever the scrollbox scrolls or resizes. */
function watchScrollMetrics(
  scroll: ScrollBoxRenderable,
  onChange: (metrics: ScrollMetrics) => void,
): () => void {
  const { viewport } = scroll;
  const scrollBar = scroll.verticalScrollBar;
  function sync(): void {
    onChange({ scrollTop: scroll.scrollTop, viewportHeight: viewport.height });
  }
  sync();
  scrollBar.on("change", sync);
  viewport.on("resize", sync);
  return () => {
    scrollBar.off("change", sync);
    viewport.off("resize", sync);
  };
}

/**
 * Track a scrollbox's scroll offset and viewport height. Pass `active` as
 * false while the scrollbox is not mounted; the listeners attach once it is.
 */
export function useScrollMetrics(
  scrollRef: RefObject<ScrollBoxRenderable | null>,
  active = true,
): ScrollMetrics {
  const [metrics, setMetrics] = useState<ScrollMetrics>({
    scrollTop: 0,
    viewportHeight: 0,
  });

  useEffect(() => {
    const scroll = scrollRef.current;
    if (!(active && scroll !== null)) {
      return;
    }
    return watchScrollMetrics(scroll, (next) => {
      setMetrics((prev) =>
        prev.scrollTop === next.scrollTop &&
        prev.viewportHeight === next.viewportHeight
          ? prev
          : next,
      );
    });
  }, [active, scrollRef]);

  return metrics;
}
