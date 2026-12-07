import { useLayoutEffect, type RefObject } from "react";

const MIN_SCALE = 0.55;

/**
 * Scales `content` down so it fits inside `stage` without scrolling.
 * It widens the content by 1/scale before scaling, so it reflows into the extra width instead of just shrinking.
 * Below MIN_SCALE, or when disabled (phones), the stage scrolls instead.
 */
export function useFit(stage: RefObject<HTMLElement>, content: RefObject<HTMLElement>, enabled: boolean, key: string) {
  useLayoutEffect(() => {
    const st = stage.current;
    const el = content.current;
    if (!st || !el) return;
    let frame = 0;

    const measure = () => {
      el.style.transform = "";
      el.style.width = "";
      st.style.overflowY = "";
      if (!enabled) return;
      const W = st.clientWidth;
      const H = st.clientHeight;
      const h = el.scrollHeight;
      if (h <= H) return;
      const s = H / h;
      if (s < MIN_SCALE) {
        st.style.overflowY = "auto";
        return;
      }
      el.style.width = `${W / s}px`;
      el.style.transform = `scale(${s})`;
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };

    measure();
    const ro = new ResizeObserver(schedule);
    ro.observe(st);
    // Watch the slide itself (its children change height as people click), not the scaled wrapper.
    for (const child of Array.from(el.children)) ro.observe(child);
    const mo = new MutationObserver(schedule);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      mo.disconnect();
    };
  }, [stage, content, enabled, key]);
}
