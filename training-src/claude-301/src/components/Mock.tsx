import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Mark";
import m from "./Mock.module.css";
import u from "../slides/slides.module.css";

/**
 * Drawn (never screenshotted) windows for the 301 slides: the desktop app, a browser, a terminal or an editor.
 * Every drawing has a fixed height, so clicking through steps never changes the size of the slide.
 */
export function Win({
  kind = "app",
  title,
  url,
  height = 440,
  children,
  side,
  label,
}: {
  kind?: "app" | "browser" | "terminal" | "editor";
  title?: ReactNode;
  url?: string;
  height?: number;
  children: ReactNode;
  side?: ReactNode;
  label?: string;
}) {
  return (
    <div className={m.win} data-kind={kind} style={{ height }} role="group" aria-label={label ?? "Illustrative drawing"}>
      <div className={m.bar}>
        <span className={m.dots}>
          <span />
          <span />
          <span />
        </span>
        {kind === "browser" ? (
          <span className={m.url}>
            <Icon name="lock" size={12} /> {url}
          </span>
        ) : (
          <span className={m.winTitle}>{title}</span>
        )}
      </div>
      <div className={m.winBody} data-side={side ? true : undefined}>
        <div className={m.winMain}>{children}</div>
        {side && <div className={m.winSide}>{side}</div>}
      </div>
    </div>
  );
}

/** One terminal line. `kind` picks the colour: a prompt you typed, Claude's text, a tool call, a result or a question. */
export function T({ kind = "out", children, on = true }: { kind?: "you" | "out" | "tool" | "ok" | "ask" | "dim" | "bad"; children: ReactNode; on?: boolean }) {
  return (
    <div className={m.t} data-kind={kind} data-on={on || undefined}>
      {kind === "you" && <span className={m.caret}>&gt;</span>}
      {kind === "tool" && <span className={m.bullet}>⏺</span>}
      <span>{children}</span>
    </div>
  );
}

/** A Claude message inside a drawn app. */
export function Bubble({ who, children }: { who: "you" | "claude"; children: ReactNode }) {
  return (
    <div className={m.bubbleRow} data-who={who}>
      {who === "claude" && <Mark size={18} className={m.bubbleMark} />}
      <div className={m.bubble}>{children}</div>
    </div>
  );
}

/** Numbered steps beside a drawing. The pressed step drives what the drawing shows. */
export function Steps({
  items,
  active,
  onPick,
}: {
  items: { title: ReactNode; body?: ReactNode }[];
  active: number;
  onPick: (i: number) => void;
}) {
  return (
    <ol className={u.steps}>
      {items.map((it, i) => (
        <li key={i}>
          <button type="button" className={u.step} aria-pressed={active === i} onClick={() => onPick(i)}>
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

/** Segmented tabs (pill switch). */
export function Tabs<T extends string>({ items, value, onChange }: { items: { id: T; label: ReactNode; icon?: IconName }[]; value: T; onChange: (v: T) => void }) {
  return (
    <div className={m.tabs} role="tablist">
      {items.map((it) => (
        <button key={it.id} type="button" role="tab" aria-selected={value === it.id} aria-pressed={value === it.id} onClick={() => onChange(it.id)}>
          {it.icon && <Icon name={it.icon} size={16} />}
          {it.label}
        </button>
      ))}
    </div>
  );
}

/** A small status pill used in plans, logs and tables. */
export function Pill({ tone = "plain", children }: { tone?: "plain" | "ok" | "bad" | "warn" | "accent"; children: ReactNode }) {
  return (
    <span className={m.pill} data-tone={tone}>
      {children}
    </span>
  );
}

/** Explanation panel beside a drawing, fixed height so its text can change without moving anything. */
export function Panel({ title, children, height }: { title: ReactNode; children: ReactNode; height?: number }) {
  return (
    <div className={m.panel} style={height ? { height } : undefined}>
      <h2 className={m.panelTitle}>{title}</h2>
      <div className={m.panelBody}>{children}</div>
    </div>
  );
}

export function Disclaimer({ children = "Illustrative drawing. Your version may look slightly different." }: { children?: ReactNode }) {
  return <p className={m.disclaimer}>{children}</p>;
}
