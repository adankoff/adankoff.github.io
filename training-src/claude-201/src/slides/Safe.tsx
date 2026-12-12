import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Win } from "../components/Win";
import u from "./slides.module.css";
import t from "./t.module.css";
import s from "./Safe.module.css";

/* ---------------- 6.1 One owner per piece ---------------- */

const PIECES: { id: string; icon: IconName; name: string; kind: string; owner: string; backup: string; checks: string[] }[] = [
  {
    id: "project",
    icon: "projects",
    name: "Vendor desk",
    kind: "Project",
    owner: "Maya Chen",
    backup: "Tom Reyes",
    checks: ["Swap expired contracts for signed renewals", "Add checked answers to Answered questions.md", "Re-run the five test questions"],
  },
  {
    id: "skill",
    icon: "sparkle",
    name: "late-delivery-credit-claim",
    kind: "Skill",
    owner: "Tom Reyes",
    backup: "Leo Park",
    checks: ["Read every problem report from the month", "Re-run the three test cases", "Update credit-rates.md when a contract changes"],
  },
  {
    id: "calc",
    icon: "artifacts",
    name: "Freight cost calculator",
    kind: "Artifact",
    owner: "Jordan Lee",
    backup: "Ana Silva",
    checks: ["Load the new rate cards on the 1st", "Change the “Rates as of” date and version", "Spot-check two quotes against the carrier's own"],
  },
  {
    id: "sched",
    icon: "clock",
    name: "Monday late-delivery check",
    kind: "Scheduled task",
    owner: "Tom Reyes",
    backup: "Maya Chen",
    checks: ["Look at the last four runs", "Pause it during the holiday shutdown", "Confirm it still drafts and never sends"],
  },
];

export function Owners() {
  const [id, setId] = useState("skill");
  const p = PIECES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="One owner for every shared piece" />
      <div className={`${u.split} ${t.fixedS}`}>
        <div className={s.map}>
          {PIECES.map((x) => (
            <button key={x.id} type="button" className={s.piece} aria-pressed={id === x.id} onClick={() => setId(x.id)}>
              <span className={s.pieceIcon}>
                <Icon name={x.icon} size={18} />
              </span>
              <span className={t.small}>{x.kind}</span>
              <span className={t.optTitle}>{x.name}</span>
              <span className={s.owner}>
                <span className={t.person}>{x.owner[0]}</span> {x.owner}
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={id} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>{p.kind}</span>
            <h2 className={t.panelTitle}>
              {p.owner} owns it. {p.backup} is the backup.
            </h2>
            <span className={t.label}>First Monday of each month, 20 minutes</span>
            <ul className={t.ticks}>
              {p.checks.map((c) => (
                <li key={c}>
                  <Icon name="check" size={16} /> {c}
                </li>
              ))}
            </ul>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Put the owner's name inside the piece itself: in the instructions, the Skill, the tool's footer.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- 6.2 Versions ---------------- */

const VERSIONS: { v: string; date: string; what: string; tests: string }[] = [
  { v: "v1", date: "Sep 2026", what: "First version, written from Tom's chat.", tests: "Normal case only" },
  { v: "v2", date: "Oct 2026", what: "Skips delays caused by our own dock.", tests: "Normal, messy, edge: all pass" },
  { v: "v3", date: "Oct 2026", what: "Names the dock log export; rejects the carrier's report.", tests: "All three, plus a wrong-file case" },
  { v: "v4", date: "Nov 2026", what: "Adds Lakeview Freight's credit rate.", tests: "All four, plus a Lakeview case" },
];

export function Versions() {
  const [i, setI] = useState(3);
  const v = VERSIONS[i];
  return (
    <div>
      <Head title="Versions people can trust" />
      <div className={s.timeline}>
        {VERSIONS.map((x, j) => (
          <button key={x.v} type="button" className={s.tick} aria-pressed={i === j} onClick={() => setI(j)}>
            <span className={s.dot} />
            <span className={s.v}>{x.v}</span>
            <span className={t.small}>{x.date}</span>
          </button>
        ))}
      </div>
      <div className={`${t.cols2} ${t.fixedS}`} style={{ height: 330 }}>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={t.code}>
              {v.v} · {v.date}
            </span>
            <p className={t.big}>{v.what}</p>
            <span className={t.label}>Tests run before release</span>
            <p>{v.tests}</p>
          </motion.div>
        </AnimatePresence>
        <div className={t.col}>
          <div className={s.fact}>
            <Icon name="users" size={18} />
            <span>
              <b>Shared with named people:</b> they get your changes the next time they use it. Test before you save.
            </span>
          </div>
          <div className={s.fact}>
            <Icon name="shield" size={18} />
            <span>
              <b>Published to the organization:</b> everyone stays on the approved version until the new one is approved.
            </span>
          </div>
          <div className={s.fact}>
            <Icon name="refresh" size={18} />
            <span>
              <b>Owners</b> can see the version history of what they uploaded and go back to an earlier version.
            </span>
          </div>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Write the change note",
            text: "Compare the old and new versions of this Skill and write a one-line change note: version, month, what changed and why. Plain words.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 6.3 Roll it out in rings ---------------- */

const RINGS: { title: string; who: string; how: string; ready: string }[] = [
  { title: "Just you", who: "The builder", how: "Personal skills. Run it on last month's real work.", ready: "The three test cases pass." },
  { title: "A pilot of three", who: "Two buyers and a dispatcher, two weeks", how: "Share with specific people. They log every problem in one place.", ready: "Two clean weeks, every report fixed." },
  { title: "The team", who: "Everyone who does this work", how: "Publish to the organization, or ask an owner to add it. They choose Available to install, Installed by default or Required.", ready: "An owner, a backup and a version note." },
];

export function Rings() {
  const [i, setI] = useState(1);
  const r = RINGS[i];
  return (
    <div>
      <Head title="Roll it out in three rings" />
      <div className={`${u.split} ${t.fixedS}`}>
        <div className={s.rings}>
          {[2, 1, 0].map((j) => (
            <button key={j} type="button" className={s.ring} data-ring={j} aria-pressed={i === j} onClick={() => setI(j)}>
              <span>{RINGS[j].title}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>Ring {i + 1}</span>
            <h2 className={t.panelTitle}>{r.who}</h2>
            <p>{r.how}</p>
            <div className={t.callout}>
              <Icon name="check" size={16} />
              <span>
                <b>Move out when:</b> {r.ready}
              </span>
            </div>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Several Skills and connectors that go together can travel as one plugin, rolled out the same way.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <TryIt
        items={[
          {
            label: "Launch message",
            text: "Draft a short message to my team announcing [tool]: what it does, one example of when to use it, what it must not be used for, who owns it, and where to report problems. Under 120 words.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 6.4 What never goes in ---------------- */

const DATA: { item: string; verdict: "never" | "careful" | "fine"; why: string }[] = [
  { item: "A password or access key in a Skill", verdict: "never", why: "Everyone you share the Skill with gets its files. Use a connector, so each person signs in as themselves." },
  { item: "Customer names in a tracker's shared storage", verdict: "careful", why: "Everyone with access sees shared data. Store only what the whole audience may see." },
  { item: "Pay or performance notes in a Project's files", verdict: "never", why: "Anyone in the Project can ask about anything in its files." },
  { item: "Vendor contracts in the team Project", verdict: "fine", why: "The team works from them every day, and they're the source answers should cite." },
  { item: "A scheduled task that sends emails on its own", verdict: "careful", why: "Nobody is watching a scheduled run. Have it draft, and let a person send." },
  { item: "Sample rates in a calculator built for training", verdict: "fine", why: "Made-up numbers carry no risk. Label them as samples." },
];

const TONE = { never: "bad", careful: "accent", fine: "ok" } as const;
const WORD = { never: "Never", careful: "Think first", fine: "Fine" } as const;

export function NeverIn() {
  const [open, setOpen] = useState<number[]>([0]);
  return (
    <div>
      <Head title="What never goes into a shared tool" />
      <div className={s.data}>
        {DATA.map((d, i) => {
          const isOpen = open.includes(i);
          return (
            <button key={d.item} type="button" className={s.dataCard} aria-pressed={isOpen} onClick={() => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))}>
              <span className={t.optTitle}>{d.item}</span>
              {isOpen ? (
                <>
                  <span className={t.tag} data-tone={TONE[d.verdict]} style={{ alignSelf: "flex-start" }}>
                    {WORD[d.verdict]}
                  </span>
                  <span className={t.small}>{d.why}</span>
                </>
              ) : (
                <span className={t.small}>Click to see</span>
              )}
            </button>
          );
        })}
      </div>
      <p className={u.disclaimer}>Your organization's data rules come first. Ask your admin what may go into Claude at all.</p>
    </div>
  );
}

/* ---------------- 6.5 Retire what nobody uses ---------------- */

const INV: { name: string; kind: string; people: number; runs: number; stale?: boolean }[] = [
  { name: "late-delivery-credit-claim", kind: "Skill", people: 7, runs: 41 },
  { name: "Freight cost calculator", kind: "Artifact", people: 5, runs: 212 },
  { name: "vendor-onboarding-pack", kind: "Skill", people: 1, runs: 0, stale: true },
  { name: "Old freight calculator (v1)", kind: "Artifact", people: 2, runs: 3, stale: true },
];

export function Retire() {
  const [pick, setPick] = useState(3);
  const [done, setDone] = useState<string[]>([]);
  const it = INV[pick];
  return (
    <div>
      <Head title="Retire what nobody uses" />
      <div className={`${u.split} ${t.fixedS}`}>
        <Win title="Team inventory · last 30 days" icon="table">
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Kind</th>
                <th>People</th>
                <th>Runs</th>
              </tr>
            </thead>
            <tbody>
              {INV.map((x, i) => (
                <tr key={x.name} data-flag={(x.stale && !done.includes(x.name)) || undefined} data-pick={pick === i || undefined} onClick={() => setPick(i)} style={{ cursor: "pointer", opacity: done.includes(x.name) ? 0.4 : 1 }}>
                  <td>
                    <button type="button" className={s.rowBtn} aria-pressed={pick === i} onClick={() => setPick(i)}>
                      {x.name}
                    </button>
                  </td>
                  <td>{x.kind}</td>
                  <td>{x.people}</td>
                  <td>{x.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Win>
        <div className={t.panel}>
          <span className={u.detailKicker}>{it.name}</span>
          {it.stale ? (
            <>
              <p className={t.big}>{it.runs === 0 ? "No runs in 30 days." : "An old copy people still open by mistake."}</p>
              <ol className={t.flow}>
                <li>
                  <span className={t.num}>1</span> Ask its last users if they still need it
                </li>
                <li>
                  <span className={t.num}>2</span> Point them to the replacement
                </li>
                <li>
                  <span className={t.num}>3</span> Stop sharing it, then archive or delete it
                </li>
              </ol>
              <button type="button" className={t.mbtn} aria-pressed={done.includes(it.name)} onClick={() => setDone((d) => (d.includes(it.name) ? d : [...d, it.name]))} style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                <Icon name="archive" size={14} /> {done.includes(it.name) ? "Retired" : "Retire it"}
              </button>
            </>
          ) : (
            <p className={t.big}>In use. Keep it, and keep its monthly check.</p>
          )}
        </div>
      </div>
      <p className={u.disclaimer}>Organization skills and plugins show how many people used them and how often, over the last 30 days.</p>
    </div>
  );
}
