import { createContext, useContext, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon, type IconName } from "./Icon";
import { Mark } from "./Mark";
import w from "./AppWindow.module.css";

/** A drawn (not screenshotted) Claude desktop window. Regions can be numbered, highlighted and clicked. */
export type Region =
  | "new"
  | "search"
  | "projects"
  | "artifacts"
  | "scheduled"
  | "recents"
  | "modes"
  | "composer"
  | "plus"
  | "project"
  | "model"
  | "account";

export type MenuId = "plus" | "model";

export const PLUS_ITEMS: { id: string; icon: IconName; label: string; hint?: string; sub?: boolean; check?: boolean }[] = [
  { id: "files", icon: "clip", label: "Upload or add files", hint: "⌘U" },
  { id: "connectors", icon: "plug", label: "Connectors", sub: true },
  { id: "plugins", icon: "sparkle", label: "Skills & plugins", sub: true },
  { id: "research", icon: "globe", label: "Research" },
  { id: "memory", icon: "brain", label: "Memory", check: true },
];

export const MODEL_ITEMS: { id: string; name: string; desc: string }[] = [
  { id: "top", name: "Fable 5.2", desc: "For your toughest challenges" },
  { id: "default", name: "Opus 5.5", desc: "For complex work and everyday tasks" },
  { id: "mid", name: "Sonnet 5.5", desc: "Most efficient for simpler tasks" },
  { id: "fast", name: "Haiku 5.5", desc: "Fastest for quick answers" },
];

const RECENTS = ["Vendor contract: renewal terms", "Rewrite the onboarding email", "Travel policy v2 vs v3", "Weekly status: warehouse move"];

interface Props {
  active?: Region | null;
  numbers?: Partial<Record<Region, number>>;
  onRegion?: (r: Region) => void;
  menu?: MenuId | null;
  menuActive?: string | null;
  onMenuItem?: (id: string) => void;
  mark?: { region: Region; ok: boolean } | null;
  composerText?: ReactNode;
  greeting?: string;
  label?: string;
}

export function AppWindow({
  active,
  numbers = {},
  onRegion,
  menu,
  menuActive,
  onMenuItem,
  mark,
  composerText,
  greeting = "Good morning, Sam",
  label = "Drawing of the Claude desktop app",
}: Props) {
  return (
    <RegionCtx.Provider value={{ active, numbers, onRegion, mark }}>
    <div className={w.frame} role="group" aria-label={label}>
      <div className={w.window}>
        <div className={w.chrome}>
          <span />
          <span />
          <span />
        </div>
        <div className={w.body}>
          <div className={w.sidebar}>
            <div className={w.sideTop}>
              <span className={w.word}>Claude</span>
              <R id="modes" className={w.modes} title="Chat or Code">
                <span className={w.modeOn}>
                  <Icon name="chat" />
                </span>
                <span>
                  <Icon name="code" />
                </span>
              </R>
            </div>
            <R id="new" className={`${w.nav} ${w.navNew}`} title="New chat">
              <Icon name="plus" /> New chat
            </R>
            <R id="search" className={w.nav} title="Search">
              <Icon name="search" /> Search
            </R>
            <R id="projects" className={w.nav} title="Projects">
              <Icon name="projects" /> Projects
            </R>
            <R id="artifacts" className={w.nav} title="Artifacts">
              <Icon name="artifacts" /> Artifacts
            </R>
            <R id="scheduled" className={w.nav} title="Scheduled">
              <Icon name="clock" /> Scheduled
            </R>
            <R id="recents" className={w.recents} title="Recents">
              <span className={w.recentsHead}>Recents</span>
              {RECENTS.map((r) => (
                <span key={r} className={w.recent}>
                  {r}
                </span>
              ))}
            </R>
            <R id="account" className={w.account} title="Your account and Settings">
              <span className={w.avatar}>S</span> Sam Rivera
              <Icon name="chevron" className={w.chev} />
            </R>
          </div>

          <div className={w.mainArea}>
            <div className={w.greeting}>
              <Mark size={28} className={w.greetMark} />
              <span>{greeting}</span>
            </div>
            <div className={w.composerWrap}>
              <R id="composer" className={w.composer} title="Message box">
                <span className={composerText ? w.typed : w.placeholder}>{composerText ?? "How can I help you today?"}</span>
              </R>
              <div className={w.composerRow}>
                <R id="plus" className={w.plus} title="The + button">
                  <Icon name="plus" />
                </R>
                <span className={w.mic}>
                  <Icon name="mic" />
                  <Icon name="wave" />
                </span>
              </div>
              <div className={w.under}>
                <R id="project" className={w.chip} title="Project picker">
                  Project <Icon name="chevron" />
                </R>
                <R id="model" className={w.chip} title="Model and effort">
                  Opus 5.5 <span className={w.dim}>Medium</span>
                </R>
              </div>

              <AnimatePresence>
                {menu === "plus" && (
                  <motion.div
                    className={`${w.menu} ${w.plusMenu}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {PLUS_ITEMS.map((it, i) => (
                      <MenuRow key={it.id} active={menuActive === it.id} onClick={onMenuItem && (() => onMenuItem(it.id))} divider={i === 1 || i === 3}>
                        <Icon name={it.icon} />
                        <span className={w.menuLabel}>{it.label}</span>
                        {it.hint && <span className={w.dim}>{it.hint}</span>}
                        {it.sub && <Icon name="right" className={w.dim} />}
                        {it.check && <Icon name="check" className={w.checkMark} />}
                      </MenuRow>
                    ))}
                  </motion.div>
                )}
                {menu === "model" && (
                  <motion.div
                    className={`${w.menu} ${w.modelMenu}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {MODEL_ITEMS.map((m) => (
                      <MenuRow key={m.id} active={menuActive === m.id} onClick={onMenuItem && (() => onMenuItem(m.id))}>
                        <span className={w.modelText}>
                          <span>{m.name}</span>
                          <span className={w.dim}>{m.desc}</span>
                        </span>
                        {m.id === "default" && <Icon name="check" className={w.checkMark} />}
                      </MenuRow>
                    ))}
                    <MenuRow active={menuActive === "effort"} onClick={onMenuItem && (() => onMenuItem("effort"))} divider>
                      <span className={w.menuLabel}>Effort</span>
                      <span className={w.dim}>Medium</span>
                      <Icon name="right" className={w.dim} />
                    </MenuRow>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
    </RegionCtx.Provider>
  );
}

const RegionCtx = createContext<Pick<Props, "active" | "numbers" | "onRegion" | "mark">>({});

function R({ id, className, children, title }: { id: Region; className?: string; children: ReactNode; title: string }) {
  const { active, numbers = {}, onRegion, mark } = useContext(RegionCtx);
  const n = numbers[id];
  const props = {
    className: `${w.region} ${className ?? ""}`,
    "data-active": active === id || undefined,
    "data-mark": mark?.region === id ? (mark.ok ? "ok" : "bad") : undefined,
  };
  const inner = (
    <>
      {children}
      {n !== undefined && (
        <span className={w.badge} aria-hidden="true">
          {n}
        </span>
      )}
    </>
  );
  return onRegion ? (
    <button type="button" {...props} onClick={() => onRegion(id)} aria-label={title} aria-pressed={active === id}>
      {inner}
    </button>
  ) : (
    <div {...props}>{inner}</div>
  );
}

function MenuRow({ children, active, onClick, divider }: { children: ReactNode; active?: boolean; onClick?: () => void; divider?: boolean }) {
  const cls = `${w.menuRow} ${divider ? w.divider : ""}`;
  return onClick ? (
    <button type="button" className={cls} data-active={active || undefined} onClick={onClick} aria-pressed={active}>
      {children}
    </button>
  ) : (
    <div className={cls} data-active={active || undefined}>
      {children}
    </div>
  );
}
