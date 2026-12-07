import { useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import k from "./Kit.module.css";

/** Slide heading: the title only, with an optional "Try it in Claude" tag. */
export function Head({ title, live }: { title: ReactNode; live?: boolean }) {
  return (
    <header className={k.head}>
      <h1 className={k.title}>{title}</h1>
      {live && <span className={k.pill}>Try it in Claude</span>}
    </header>
  );
}

/** A prompt to copy. Text may contain [[ctx:…]] [[task:…]] [[src:…]] [[out:…]] [[chk:…]] highlights. */
export function Prompt({ text, label = "Prompt", compact }: { text: string; label?: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);
  const plain = text.replace(/\[\[(\w+):([^\]]*)\]\]/g, "$2");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plain);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = plain;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };
  return (
    <figure className={k.prompt} data-compact={compact || undefined}>
      <figcaption className={k.promptBar}>
        <span>{label}</span>
        <button type="button" className={k.copy} onClick={copy} data-copy aria-label={`Copy ${label.toLowerCase()}`}>
          <Icon name={copied ? "check" : "copy"} size={14} />
          {copied ? "Copied" : "Copy"}
        </button>
      </figcaption>
      <p className={k.promptText}>{renderParts(text)}</p>
    </figure>
  );
}

export function renderParts(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\[\[(\w+):([^\]]*)\]\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <mark key={m.index} className={k.part} data-part={m[1]}>
        {m[2]}
      </mark>,
    );
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Note({ children }: { children: ReactNode }) {
  return <p className={k.note}>{children}</p>;
}

export function Card({ children, className, accent }: { children: ReactNode; className?: string; accent?: string }) {
  return (
    <div className={`${k.card} ${className ?? ""}`} style={accent ? ({ "--card-accent": accent } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
