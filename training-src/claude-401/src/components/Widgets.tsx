import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Mark";
import u from "../slides/slides.module.css";
import x from "./Widgets.module.css";

export type Tone = "ok" | "warn" | "bad" | "muted" | "accent";

export function Pill({ tone = "muted", children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={x.pill} data-tone={tone}>
      {children}
    </span>
  );
}

/** Numbered, clickable list. The pressed item drives a detail panel or drawing beside it. */
export function StepList({
  items,
  active,
  onSelect,
  compact,
}: {
  items: { title: ReactNode; body?: ReactNode; key?: string }[];
  active: number;
  onSelect: (i: number) => void;
  compact?: boolean;
}) {
  return (
    <ol className={u.steps} data-compact={compact || undefined}>
      {items.map((it, i) => (
        <li key={it.key ?? i}>
          <button type="button" className={`${u.step} ${compact ? x.stepCompact : ""}`} aria-pressed={active === i} onClick={() => onSelect(i)}>
            <span className={u.stepNum}>{i + 1}</span>
            <span>
              <span className={u.stepTitle}>{it.title}</span>
              {it.body && <span className={u.stepBody}>{it.body}</span>}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

/** Detail panel whose content fades when `id` changes. Give it a fixed height with `height` so clicks don't move the page. */
export function Detail({ id, kicker, title, children, height }: { id: string | number; kicker?: ReactNode; title?: ReactNode; children?: ReactNode; height?: number }) {
  return (
    <div className={`${u.detail} ${x.detail}`} style={height ? { height } : undefined} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {kicker && <span className={u.detailKicker}>{kicker}</span>}
          {title && <h2 className={u.detailTitle}>{title}</h2>}
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function Toggle({ on, onClick, label, desc, disabled }: { on: boolean; onClick?: () => void; label: ReactNode; desc?: ReactNode; disabled?: boolean }) {
  return (
    <button type="button" className={x.toggleRow} aria-pressed={on} onClick={onClick} disabled={disabled}>
      <span className={x.toggleText}>
        <span className={x.toggleLabel}>{label}</span>
        {desc && <span className={x.toggleDesc}>{desc}</span>}
      </span>
      <span className={x.switch} data-on={on || undefined}>
        <span />
      </span>
    </button>
  );
}

export function Chips<T extends string | number>({ items, active, onSelect, label }: { items: { id: T; label: ReactNode }[]; active: T; onSelect: (id: T) => void; label?: string }) {
  return (
    <div className={u.chips} role="group" aria-label={label}>
      {items.map((it) => (
        <button key={it.id} type="button" className={u.chip} aria-pressed={active === it.id} onClick={() => onSelect(it.id)}>
          {it.label}
        </button>
      ))}
    </div>
  );
}

export interface NavItem {
  id: string;
  label: string;
  icon: IconName;
}

/** A drawn (not screenshotted) admin console: title bar, left navigation, page. Illustrative only. */
export function Console({
  org = "Lakeshore Supply Co.",
  nav,
  active,
  onNav,
  heading,
  children,
  height = 470,
  label = "Drawing of an admin console",
}: {
  org?: string;
  nav: NavItem[];
  active: string;
  onNav?: (id: string) => void;
  heading: ReactNode;
  children: ReactNode;
  height?: number;
  label?: string;
}) {
  return (
    <div className={x.console} style={{ height }} role="group" aria-label={label}>
      <div className={x.chrome}>
        <span />
        <span />
        <span />
        <span className={x.chromeTitle}>Admin settings</span>
      </div>
      <div className={x.consoleBody}>
        <nav className={x.consoleNav}>
          <div className={x.orgRow}>
            <Mark size={18} />
            <span>{org}</span>
          </div>
          {nav.map((n) =>
            onNav ? (
              <button key={n.id} type="button" className={x.navItem} aria-pressed={active === n.id} onClick={() => onNav(n.id)}>
                <Icon name={n.icon} size={16} /> {n.label}
              </button>
            ) : (
              <span key={n.id} className={x.navItem} data-active={active === n.id || undefined}>
                <Icon name={n.icon} size={16} /> {n.label}
              </span>
            ),
          )}
        </nav>
        <div className={x.consoleMain}>
          <div className={x.consoleHeading}>{heading}</div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** A horizontal bar for scores and meters. */
export function Bar({ value, max = 100, tone = "accent" }: { value: number; max?: number; tone?: Tone }) {
  return (
    <span className={x.bar} data-tone={tone}>
      <motion.span initial={false} animate={{ width: `${Math.max(0, Math.min(100, (value / max) * 100))}%` }} transition={{ duration: 0.3 }} />
    </span>
  );
}

export function Illustrative() {
  return <p className={u.disclaimer}>Illustrative drawing. Your admin screens may be laid out differently; names follow Anthropic's help centre as of December 2026.</p>;
}
