import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "./Icon";
import { Mark } from "./Mark";
import c from "./Chat.module.css";

/** A drawn chat thread: user bubbles on the right, Claude's answers on the left. */
export function Thread({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className={c.thread}>
      {title && <div className={c.threadTitle}>{title}</div>}
      <div className={c.messages}>{children}</div>
    </div>
  );
}

export function You({ children, file }: { children: ReactNode; file?: string }) {
  return (
    <motion.div className={c.youRow} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
      {file && (
        <span className={c.file}>
          <Icon name="doc" size={16} /> {file}
        </span>
      )}
      <div className={c.you}>{children}</div>
    </motion.div>
  );
}

export function Claude({ children, typing }: { children?: ReactNode; typing?: boolean }) {
  return (
    <motion.div className={c.claudeRow} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }}>
      <Mark size={20} className={c.claudeMark} />
      <div className={c.claude}>{typing ? <Typing /> : children}</div>
    </motion.div>
  );
}

function Typing() {
  return (
    <span className={c.typing} aria-label="Claude is writing">
      <span />
      <span />
      <span />
    </span>
  );
}

/** Shows a "writing…" pause, then the answer. Changing `version` replays it. */
export function Reply({ children, version, delay = 700 }: { children: ReactNode; version: string | number; delay?: number }) {
  const [ready, setReady] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setReady(true);
      return;
    }
    setReady(false);
    const t = window.setTimeout(() => setReady(true), first.current ? delay : delay * 0.6);
    first.current = false;
    return () => window.clearTimeout(t);
  }, [version, delay]);
  return (
    <AnimatePresence mode="wait">
      {ready ? (
        <motion.div key={`a-${version}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
          <Claude>{children}</Claude>
        </motion.div>
      ) : (
        <motion.div key={`t-${version}`} exit={{ opacity: 0 }}>
          <Claude typing />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A small table for drawn answers. */
export function MiniTable({ head, rows, flag }: { head: string[]; rows: ReactNode[][]; flag?: number[] }) {
  return (
    <table className={c.table}>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} data-flag={flag?.includes(i) || undefined}>
            {r.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
