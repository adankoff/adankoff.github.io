import { useState, type ReactNode } from "react";
import { Icon } from "./Icon";
import k from "./Kit.module.css";

/** Slide heading: the title only. Prompts to try go in <TryIt> at the bottom of the slide. */
export function Head({ title }: { title: ReactNode }) {
  return (
    <header className={k.head}>
      <h1 className={k.title}>{title}</h1>
    </header>
  );
}

function useCopy(text: string) {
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
  return { copied, copy };
}

function CopyButton({ text, label }: { text: string; label: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <button type="button" className={k.copy} onClick={copy} data-copy aria-label={`Copy ${label.toLowerCase()}`}>
      <Icon name={copied ? "check" : "copy"} size={14} />
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

/** A prompt to copy. Text may contain [[ctx:…]] [[task:…]] [[src:…]] [[out:…]] [[chk:…]] highlights. */
export function Prompt({ text, label = "Prompt", compact }: { text: string; label?: string; compact?: boolean }) {
  return (
    <figure className={k.prompt} data-compact={compact || undefined}>
      <figcaption className={k.promptBar}>
        <span>{label}</span>
        <CopyButton text={text} label={label} />
      </figcaption>
      <p className={k.promptText}>{renderParts(text)}</p>
    </figure>
  );
}

export type TryItem = { label: string; text: string };

/** "Try this yourself": prompts to paste into Claude, always at the bottom of a slide, same look everywhere. */
export function TryIt({ items }: { items: TryItem[] }) {
  return (
    <section className={k.try} aria-label="Try this yourself">
      <h2 className={k.tryHead}>
        <span className={k.tryIcon}>
          <Icon name="tryIt" size={16} />
        </span>
        Try this yourself
      </h2>
      <ol className={k.tryList}>
        {items.map((x) => (
          <li key={x.label} className={k.tryItem}>
            <span className={k.tryBody}>
              <span className={k.tryLabel}>{x.label}</span>
              <span className={k.tryText} title={x.text.replace(/\[\[(\w+):([^\]]*)\]\]/g, "$2")}>
                {renderParts(x.text)}
              </span>
            </span>
            <CopyButton text={x.text} label={x.label} />
          </li>
        ))}
      </ol>
    </section>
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
