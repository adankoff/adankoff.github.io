import { useLayoutEffect, type RefObject } from "react";

const MIN_SCALE = 0.55;

/**
 * Scales `content` down so it fits inside `stage` without scrolling.
 * It widens the content by 1/scale before scaling, so it reflows into the extra width instead of just shrinking.
 * Below MIN_SCALE, or when disabled (phones), the stage scrolls instead.
 * While people click around a slide the scale only ever shrinks, so toggling something
 * smaller doesn't zoom the whole slide in and out. A new slide or a window resize starts over.
 */
export function useFit(stage: RefObject<HTMLElement>, content: RefObject<HTMLElement>, enabled: boolean, key: string) {
  useLayoutEffect(() => {
    const st = stage.current;
    const el = content.current;
    if (!st || !el) return;
    let frame = 0;
    let scale = 1;
    let scrolling = false;

    const measure = (reset: boolean) => {
      if (reset) {
        scale = 1;
        scrolling = false;
      }
      if (scrolling) return;
      el.style.transform = "";
      el.style.width = "";
      st.style.overflowY = "";
      if (!enabled) return;
      const W = st.clientWidth;
      const H = st.clientHeight;
      const h = el.scrollHeight;
      const s = Math.min(scale, h <= H ? 1 : H / h);
      if (s < MIN_SCALE) {
        scrolling = true;
        st.style.overflowY = "auto";
        return;
      }
      scale = s;
      if (s >= 1) return;
      el.style.width = `${W / s}px`;
      el.style.transform = `scale(${s})`;
    };

    let pendingReset = false;
    const schedule = (reset: boolean) => {
      pendingReset ||= reset;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = pendingReset;
        pendingReset = false;
        measure(r);
      });
    };

    measure(true);
    let lastW = st.clientWidth;
    let lastH = st.clientHeight;
    const stageRo = new ResizeObserver(() => {
      if (st.clientWidth === lastW && st.clientHeight === lastH) return;
      lastW = st.clientWidth;
      lastH = st.clientHeight;
      schedule(true);
    });
    stageRo.observe(st);
    const ro = new ResizeObserver(() => schedule(false));
    // Watch the slide itself (its children change height as people click), not the scaled wrapper.
    for (const child of Array.from(el.children)) ro.observe(child);
    const mo = new MutationObserver(() => schedule(false));
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      stageRo.disconnect();
      mo.disconnect();
    };
  }, [stage, content, enabled, key]);
}
