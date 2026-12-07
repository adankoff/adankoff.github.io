import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import u from "./slides.module.css";
import a from "./Artifacts.module.css";

/* ---------------- Shared drawing: an Artifact panel and the dashboard inside it ---------------- */

const TITLE = "Operations dashboard";

function Frame({
  title = TITLE,
  version,
  versions,
  onVersion,
  children,
  badge,
}: {
  title?: string;
  version?: number;
  versions?: number;
  onVersion?: (v: number) => void;
  children: ReactNode;
  badge?: (n: 2 | 3 | 4) => ReactNode;
}) {
  const v = version ?? 1;
  const n = versions ?? 1;
  return (
    <div className={a.frame}>
      <div className={a.frameBar}>
        {badge?.(2)}
        <Icon name="artifacts" size={15} />
        <span className={a.frameTitle}>{title}</span>
        <span className={a.versions}>
          {badge?.(3)}
          <button type="button" aria-label="Previous version" disabled={!onVersion || v <= 1} onClick={() => onVersion?.(v - 1)}>
            <Icon name="arrowLeft" size={12} />
          </button>
          <span>
            Version {v} of {n}
          </span>
          <button type="button" aria-label="Next version" disabled={!onVersion || v >= n} onClick={() => onVersion?.(v + 1)}>
            <Icon name="arrowRight" size={12} />
          </button>
        </span>
        <span className={a.frameActions}>
          {badge?.(4)}
          <span>
            <Icon name="copy" size={13} /> Copy
          </span>
          <span>Download</span>
          <span className={a.share}>Share</span>
        </span>
      </div>
      <div className={a.frameBody}>{children}</div>
    </div>
  );
}

type Row = { vendor: string; renews: string; days: number; owner: string };
const RENEWALS: Row[] = [
  { vendor: "Brightline Freight", renews: "Apr 30", days: 52, owner: "Priya" },
  { vendor: "Northgate Packaging", renews: "Jun 15", days: 98, owner: "Marcus" },
  { vendor: "Cedar Pallet Co.", renews: "Apr 2", days: 24, owner: "—" },
  { vendor: "Harbor Fleet Services", renews: "May 20", days: 82, owner: "Dana" },
];
const WEEKS = [
  { w: "Feb 17", pct: 97.8 },
  { w: "Feb 24", pct: 98.4 },
  { w: "Mar 3", pct: 95.1 },
  { w: "Mar 10", pct: 96.4 },
];

/** The dashboard Claude builds. `step` reveals it piece by piece; the flags apply the follow-up changes. */
function Dashboard({ step = 9, urgent, chart, sorted }: { step?: number; urgent?: boolean; chart?: boolean; sorted?: boolean }) {
  const rows = sorted ? [...RENEWALS].sort((x, y) => x.days - y.days) : RENEWALS;
  const show = (n: number) => step >= n;
  const fade = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };
  return (
    <div className={a.dash}>
      {show(1) && (
        <motion.div {...fade} className={a.dashHead}>
          <strong>Lakeshore Supply Co. · Operations</strong>
          <span>Week of March 10</span>
        </motion.div>
      )}
      {show(2) && (
        <motion.div {...fade} className={a.kpis}>
          {[
            ["On-time deliveries", "96.4%", "Target 98%"],
            ["Open purchase orders", "38", "6 overdue"],
            ["Renewals, next 120 days", "4", "1 has no owner"],
          ].map(([label, value, note]) => (
            <div key={label} className={a.kpi}>
              <span className={a.kpiLabel}>{label}</span>
              <span className={a.kpiValue}>{value}</span>
              <span className={a.kpiNote}>{note}</span>
            </div>
          ))}
        </motion.div>
      )}
      {show(3) && chart !== false && (
        <motion.div {...fade} className={a.chart} aria-label="On-time deliveries by week">
          <span className={a.chartTitle}>On-time deliveries by week</span>
          <div className={a.bars}>
            {WEEKS.map((x) => (
              <div key={x.w} className={a.barCol}>
                <span className={a.barVal}>{x.pct}%</span>
                <span className={a.bar} style={{ height: `${(x.pct - 90) * 9}px` }} data-low={x.pct < 98 || undefined} />
                <span className={a.barLabel}>{x.w}</span>
              </div>
            ))}
          </div>
        </motion.div>
      )}
      {show(4) && (
        <motion.table {...fade} className={a.table}>
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Renews</th>
              <th>Days left</th>
              <th>Owner</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <motion.tr layout key={r.vendor} data-urgent={(urgent && r.days < 60) || undefined}>
                <td>{r.vendor}</td>
                <td>{r.renews}</td>
                <td>{r.days}</td>
                <td>{r.owner}</td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      )}
    </div>
  );
}

function MiniChat({ children }: { children: ReactNode }) {
  return <div className={a.miniChat}>{children}</div>;
}

/* ---------------- 5.1 What an Artifact is ---------------- */

const PARTS: { title: string; body: string }[] = [
  { title: "The chat", body: "You ask on the left. Claude explains what it built and asks about anything unclear." },
  { title: "The Artifact", body: "The finished thing, in its own panel: a document, table, chart, diagram or small app you can use as is." },
  { title: "Versions", body: "Every change makes a new version. Step back to an earlier one if a change made it worse." },
  { title: "Copy, download, share", body: "Paste it into an email, download the file, or share a link with your team." },
];

export function WhatArtifact() {
  const [i, setI] = useState(1);
  const badge = (n: number) => (
    <button type="button" className={a.badge} data-on={i === n - 1 || undefined} onClick={() => setI(n - 1)} aria-label={PARTS[n - 1].title}>
      {n}
    </button>
  );
  return (
    <div>
      <Head title="An Artifact is the thing itself, beside the chat" />
      <div className={u.split}>
        <div className={a.window}>
          <MiniChat>
            {badge(1)}
            <p className={a.you}>Build a one-page operations dashboard from the attached weekly numbers.</p>
            <p className={a.claude}>Here's the dashboard. Two renewals are under 60 days; Cedar Pallet has no owner yet.</p>
          </MiniChat>
          <Frame badge={(n) => badge(n)}>
            <Dashboard />
          </Frame>
        </div>
        <ol className={u.steps}>
          {PARTS.map((p, n) => (
            <li key={p.title}>
              <button type="button" className={u.step} aria-pressed={i === n} onClick={() => setI(n)}>
                <span className={u.stepNum}>{n + 1}</span>
                <span>
                  <span className={u.stepTitle}>{p.title}</span>
                  <span className={u.stepBody}>{p.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/* ---------------- 5.2 From prompt to Artifact ---------------- */

const BUILD_PROMPT =
  "Build a one-page operations dashboard from the attached weekly numbers: three headline figures, a bar chart of on-time deliveries by week, and a table of vendor contracts renewing in the next 120 days. Mark anything without an owner.";

export function FromPrompt() {
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (run === 0) return;
    setStep(0);
    const ids = [1, 2, 3, 4, 5].map((n) => window.setTimeout(() => setStep(n), 500 + n * 650));
    return () => ids.forEach(window.clearTimeout);
  }, [run]);
  return (
    <div>
      <Head title="Ask for it, and it builds beside the chat" live />
      <div className={u.split}>
        <div className={a.window}>
          <MiniChat>
            {run > 0 && <p className={a.you}>{BUILD_PROMPT}</p>}
            {step >= 5 && <p className={a.claude}>Done. Cedar Pallet Co. renews in 24 days and has no owner.</p>}
          </MiniChat>
          <Frame>
            {step === 0 ? (
              <div className={a.empty}>
                <button type="button" className={u.btn} onClick={() => setRun((r) => r + 1)}>
                  <Icon name="sparkle" /> Send the prompt
                </button>
              </div>
            ) : (
              <Dashboard step={step} />
            )}
          </Frame>
        </div>
        <div className={u.stack}>
          <Prompt text={BUILD_PROMPT} />
          <div className={u.tip}>
            <Icon name="sparkle" /> Name the pieces you want (figures, chart, table) and what to flag. The rest you can change by asking.
          </div>
          {step >= 5 && (
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setRun((r) => r + 1)}>
              <Icon name="refresh" /> Play again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5.3 What you can make ---------------- */

const KINDS: { id: string; icon: IconName; title: string; prompt: string; preview: ReactNode }[] = [
  {
    id: "doc",
    icon: "doc",
    title: "Document",
    prompt: "Turn my notes from the attached file into a one-page memo to the warehouse team about the new dock hours: what changes, when, and who to ask.",
    preview: (
      <div className={a.pvDoc}>
        <strong>Memo: new loading-dock hours</strong>
        <span>To: Warehouse team · From: Operations</span>
        <p>Starting Monday, March 17, both distribution centres receive deliveries from 6:00 to 14:00…</p>
        <i />
        <i />
        <i data-short />
      </div>
    ),
  },
  {
    id: "table",
    icon: "sliders",
    title: "Tracker",
    prompt: "Make a tracker for the warehouse move: task, owner, due date and status, with filters for owner and status. Start with the tasks in the attached plan.",
    preview: (
      <div className={a.pvTable}>
        {["Task", "Owner", "Due", "Status"].map((h) => (
          <b key={h}>{h}</b>
        ))}
        {[
          ["Book movers", "Dana", "Apr 4", "Done"],
          ["Label racking", "Marcus", "Apr 9", "Started"],
          ["Update addresses", "Priya", "Apr 11", "To do"],
        ].flat().map((c, n) => (
          <span key={n}>{c}</span>
        ))}
      </div>
    ),
  },
  {
    id: "chart",
    icon: "gauge",
    title: "Chart",
    prompt: "From the attached spreadsheet, make a bar chart of monthly freight costs by carrier for the last 12 months, with a line for the budget.",
    preview: (
      <div className={a.pvChart}>
        {[40, 55, 48, 62, 58, 70, 66, 52].map((h, n) => (
          <span key={n} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  {
    id: "diagram",
    icon: "projects",
    title: "Diagram",
    prompt: "Draw a flowchart of our purchase-approval process from the attached policy: who approves at each amount, and what happens if they say no.",
    preview: (
      <div className={a.pvFlow}>
        <span>Request</span>
        <i />
        <span>Under $5k? Manager</span>
        <i />
        <span>Over $5k? Director</span>
        <i />
        <span>PO issued</span>
      </div>
    ),
  },
  {
    id: "app",
    icon: "keyboard",
    title: "Small app",
    prompt: "Build a simple calculator for pallet orders: I enter the number of cases and the case size, and it shows how many pallets and trucks we need.",
    preview: (
      <div className={a.pvApp}>
        <label>
          Cases <span>1,200</span>
        </label>
        <label>
          Cases per pallet <span>48</span>
        </label>
        <div>
          <strong>25 pallets</strong> · 2 trucks
        </div>
      </div>
    ),
  },
];

export function Gallery() {
  const [k, setK] = useState(KINDS[0].id);
  const kind = KINDS.find((x) => x.id === k)!;
  return (
    <div>
      <Head title="What you can make" live />
      <div className={a.kinds} role="tablist">
        {KINDS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={k === x.id} className={a.kind} onClick={() => setK(x.id)}>
            <Icon name={x.icon} size={20} />
            {x.title}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={k} className={a.kindPanel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <Frame title={kind.title}>{kind.preview}</Frame>
          <Prompt text={kind.prompt} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------------- 5.4 Change it by asking ---------------- */

const CHANGES = [
  { you: "Highlight renewals under 60 days in red.", reply: "Done: Brightline and Cedar Pallet are highlighted.", set: { urgent: true } },
  { you: "Sort the table by days left.", reply: "Sorted, soonest first.", set: { sorted: true } },
  { you: "Drop the chart. Leadership only reads the table.", reply: "Removed the chart. The headline figures stay.", set: { chart: false } },
];

export function ChangeIt() {
  const [made, setMade] = useState(0); // how many changes have been asked for
  const [view, setView] = useState(1); // which version is on screen (1 = original)
  const flags = CHANGES.slice(0, view - 1).reduce((acc, c) => ({ ...acc, ...c.set }), {} as { urgent?: boolean; sorted?: boolean; chart?: boolean });
  const ask = (n: number) => {
    setMade(n + 1);
    setView(n + 2);
  };
  return (
    <div>
      <Head title="Change it by asking" />
      <div className={u.split}>
        <div className={a.window}>
          <MiniChat>
            {CHANGES.slice(0, made).map((c) => (
              <div key={c.you}>
                <p className={a.you}>{c.you}</p>
                <p className={a.claude}>{c.reply}</p>
              </div>
            ))}
          </MiniChat>
          <Frame version={view} versions={made + 1} onVersion={setView}>
            <Dashboard urgent={flags.urgent} sorted={flags.sorted} chart={flags.chart} />
          </Frame>
        </div>
        <div className={u.stack}>
          <span className={u.detailKicker}>Your follow-up</span>
          {CHANGES.map((c, n) => (
            <button key={c.you} type="button" className={a.ask} disabled={n !== made} aria-pressed={n < made} onClick={() => ask(n)}>
              {n < made && <Icon name="check" size={14} />} “{c.you}”
            </button>
          ))}
          <div className={u.tip}>
            <Icon name="sparkle" /> One change per message. Use the arrows on the Artifact to go back to any earlier version.
          </div>
          {made > 0 && (
            <button
              type="button"
              className={`${u.btn} ${u.btnGhost}`}
              onClick={() => {
                setMade(0);
                setView(1);
              }}
            >
              <Icon name="refresh" /> Start over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5.5 Where they live, and sharing safely ---------------- */

const LIST = ["Operations dashboard", "Warehouse move tracker", "Pallet order calculator", "Purchase-approval flowchart", "Memo: new dock hours"];

const RULES: { icon: IconName; title: string; body: string }[] = [
  { icon: "lock", title: "Private until you share it", body: "Only you can see a new Artifact. Your admin's settings decide who a shared link can reach." },
  { icon: "user", title: "Check what's inside first", body: "Leave out personal, salary, customer and contract details before you share a link." },
  { icon: "refresh", title: "A shared link shows one version", body: "Change the Artifact later and share again, so people see the latest numbers." },
  { icon: "check", title: "Check it like any answer", body: "Spot-check figures against the source file before the dashboard goes to leadership." },
];

export function Sharing() {
  return (
    <div>
      <Head title="Where they live, and sharing safely" />
      <div className={u.split}>
        <div className={a.library}>
          <div className={a.libHead}>
            <Icon name="artifacts" size={16} /> Artifacts
          </div>
          <ul>
            {LIST.map((x, n) => (
              <li key={x}>
                <span className={a.libIcon}>
                  <Icon name={n === 0 ? "gauge" : n === 2 ? "keyboard" : "doc"} size={14} />
                </span>
                {x}
                <span className={a.libState}>{n === 0 ? "Shared with team" : "Private"}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className={a.rules}>
          {RULES.map((r) => (
            <li key={r.title}>
              <span className={a.ruleIcon}>
                <Icon name={r.icon} size={18} />
              </span>
              <span>
                <strong>{r.title}</strong>
                <span>{r.body}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
