import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { DeckContext, flatten, sectionProgress, type DeckApi } from "./deck";
import { SECTIONS, BRAND } from "./sections";
import { useTheme } from "./hooks/useTheme";
import { useMediaQuery } from "./hooks/useMediaQuery";
import { useFit } from "./hooks/useFit";
import { Icon } from "./components/Icon";
import { Mark } from "./components/Mark";
import s from "./App.module.css";

const SEEN_KEY = `${BRAND.storage}:seen`;
const LAST_KEY = `${BRAND.storage}:last`;

function readSeen(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "[]");
    return new Set(Array.isArray(raw) ? raw.filter((x) => typeof x === "string") : []);
  } catch {
    return new Set();
  }
}

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage blocked: progress lasts for this visit only */
  }
}

function isTyping(el: EventTarget | null) {
  const t = el as HTMLElement | null;
  return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
}

export default function App() {
  const slides = useMemo(() => flatten(SECTIONS), []);
  const byKey = useMemo(() => new Map(slides.map((x) => [x.key, x])), [slides]);
  const fromHash = useCallback(() => byKey.get(decodeURIComponent(window.location.hash.slice(1)))?.index ?? 0, [byKey]);

  const [index, setIndex] = useState(fromHash);
  const [dir, setDir] = useState(1);
  const [seen, setSeen] = useState(readSeen);
  const [lastVisited] = useState(() => {
    try {
      return localStorage.getItem(LAST_KEY);
    } catch {
      return null;
    }
  });
  const { theme, toggle } = useTheme();
  const reduce = useReducedMotion();
  const mainRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fitRef = useRef<HTMLDivElement>(null);
  const firstSync = useRef(true);
  const wide = useMediaQuery("(min-width: 900px)");
  const current = slides[index];
  useFit(stageRef, fitRef, wide, current.key);

  const go = useCallback(
    (i: number) => {
      const n = Math.max(0, Math.min(slides.length - 1, i));
      setIndex((old) => {
        setDir(n >= old ? 1 : -1);
        return n;
      });
    },
    [slides.length],
  );

  // Keep the hash, the "seen" set and the resume point in step with the slide on screen.
  useEffect(() => {
    const key = current.key;
    if (decodeURIComponent(window.location.hash.slice(1)) !== key) {
      // First render fixes up the URL in place; every later move adds a history entry so Back/Forward work.
      if (firstSync.current) history.replaceState(null, "", `#${key}`);
      else history.pushState(null, "", `#${key}`);
    }
    firstSync.current = false;
    document.title = `${current.title} · ${BRAND.name}`;
    setSeen((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev).add(key);
      store(SEEN_KEY, JSON.stringify([...next]));
      return next;
    });
    if (index > 0) store(LAST_KEY, key);
    mainRef.current?.scrollTo({ top: 0 });
    stageRef.current?.scrollTo({ top: 0 });
  }, [current, index]);

  useEffect(() => {
    const onHash = () => go(fromHash());
    window.addEventListener("hashchange", onHash);
    window.addEventListener("popstate", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
      window.removeEventListener("popstate", onHash);
    };
  }, [fromHash, go]);

  // Keyboard: ← → move, 0–6 jump to a section, C copies the slide's first prompt.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTyping(e.target)) return;
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        e.preventDefault();
        go(index + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(index - 1);
      } else if (/^[0-9]$/.test(e.key)) {
        const sec = SECTIONS.find((x) => x.num === e.key);
        if (sec) go(slides.findIndex((x) => x.section.id === sec.id));
      } else if (e.key === "c" || e.key === "C") {
        (mainRef.current?.querySelector("[data-copy]") as HTMLButtonElement | null)?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, index, slides]);

  // Swipe between slides on touch screens.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") touch.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const t = touch.current;
    touch.current = null;
    if (!t || e.pointerType !== "touch") return;
    const dx = e.clientX - t.x;
    if (Math.abs(dx) > 70 && Math.abs(e.clientY - t.y) < 50) go(index + (dx < 0 ? 1 : -1));
  };

  const api: DeckApi = useMemo(
    () => ({
      sections: SECTIONS,
      slides,
      current,
      seen,
      lastVisited,
      goTo: (key) => {
        const t = byKey.get(key);
        if (t) go(t.index);
      },
      next: () => go(index + 1),
    }),
    [slides, current, seen, lastVisited, byKey, go, index],
  );

  const prev = slides[index - 1];
  const nextSlide = slides[index + 1];
  const inSection = current.section.slides.findIndex((x) => x.id === current.id);
  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -40 }),
  };

  return (
    <DeckContext.Provider value={api}>
      <div className={s.shell}>
        <aside className={s.rail} aria-label="Course sections">
          <button type="button" className={s.brand} onClick={() => go(0)}>
            <Mark size={26} />
            <span>
              <span className={s.brandTitle}>{BRAND.name}</span>
              <span className={s.brandSub}>An interactive course</span>
            </span>
          </button>
          <nav className={s.sections}>
            {SECTIONS.map((sec) => {
              const p = sectionProgress(sec, seen);
              const active = sec.id === current.section.id;
              const first = slides.find((x) => x.section.id === sec.id)!;
              return (
                <div key={sec.id} className={s.sec} data-active={active || undefined} data-soon={sec.soon || undefined}>
                  <button type="button" className={s.secBtn} onClick={() => go(first.index)} aria-current={active ? "true" : undefined}>
                    <span className={s.secNum} data-done={p.complete || undefined}>
                      {p.complete ? <Icon name="check" size={14} stroke={2.2} /> : sec.num}
                    </span>
                    <span className={s.secTitle}>
                      {sec.title}
                      {sec.soon && <span className={s.soon}>coming</span>}
                    </span>
                  </button>
                  {active && (
                    <ol className={s.slideList}>
                      {sec.slides.map((sl) => {
                        const key = `${sec.id}/${sl.id}`;
                        return (
                          <li key={key}>
                            <button
                              type="button"
                              className={s.slideLink}
                              data-current={key === current.key || undefined}
                              data-seen={seen.has(key) || undefined}
                              onClick={() => api.goTo(key)}
                            >
                              {sl.title}
                            </button>
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>
              );
            })}
          </nav>
          <div className={s.railFoot}>
            <button type="button" className={s.iconBtn} onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
            <span className={s.keysHint}>
              <kbd>←</kbd> <kbd>→</kbd> move · <kbd>0</kbd>–<kbd>{SECTIONS.length - 1}</kbd> sections
            </span>
          </div>
        </aside>

        <main ref={mainRef} className={s.main} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div className={s.topbar}>
            <span className={s.kicker}>
              {current.section.num} · {current.section.title}
            </span>
            <span className={s.count}>
              {inSection + 1} / {current.section.slides.length}
            </span>
            <button type="button" className={`${s.iconBtn} ${s.mobileOnly}`} onClick={toggle} aria-label="Toggle theme">
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
          </div>
          <div className={s.progress} aria-hidden="true">
            <span style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
          </div>

          <div className={s.stage} ref={stageRef}>
            <div className={s.fit} ref={fitRef}>
            {/* Enter-only animation: an exit phase can stall when slides change quickly (Back/Forward, key repeat). */}
            <motion.div
              key={current.key}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
              className={s.slide}
            >
              <current.Component />
            </motion.div>
            </div>
          </div>

          <nav className={s.pager} aria-label="Slide navigation">
            <button type="button" className={s.pagerBtn} onClick={() => go(index - 1)} disabled={!prev}>
              <Icon name="arrowLeft" />
              <span className={s.pagerLabel}>{prev ? prev.title : "Start"}</span>
            </button>
            <button type="button" className={`${s.pagerBtn} ${s.pagerNext}`} onClick={() => go(index + 1)} disabled={!nextSlide}>
              <span className={s.pagerLabel}>{nextSlide ? nextSlide.title : "The end"}</span>
              <Icon name="arrowRight" />
            </button>
          </nav>
        </main>
      </div>
    </DeckContext.Provider>
  );
}
