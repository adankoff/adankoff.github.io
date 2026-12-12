import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import t from "./Win.module.css";

/** A drawn app window: three dots, a title, and any body. Used for the mock screens in 201. */
export function Win({ title, icon, children, className, foot }: { title: ReactNode; icon?: IconName; children: ReactNode; className?: string; foot?: ReactNode }) {
  return (
    <div className={`${t.win} ${className ?? ""}`} role="group" aria-label={typeof title === "string" ? title : undefined}>
      <div className={t.bar}>
        <span className={t.dots}>
          <span />
          <span />
          <span />
        </span>
        {icon && <Icon name={icon} size={14} />}
        <span className={t.title}>{title}</span>
      </div>
      <div className={t.body}>{children}</div>
      {foot && <div className={t.foot}>{foot}</div>}
    </div>
  );
}

/** A small coloured label for who does a step: Claude, a person, or both. */
export function Lane({ who }: { who: "claude" | "draft" | "people" }) {
  const label = who === "claude" ? "Claude does it" : who === "draft" ? "Claude drafts, a person decides" : "People only";
  return (
    <span className={t.lane} data-who={who}>
      {label}
    </span>
  );
}
