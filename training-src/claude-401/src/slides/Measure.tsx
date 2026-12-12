import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Bar, Detail, Pill, Toggle } from "../components/Widgets";
import u from "./slides.module.css";
import m from "./Measure.module.css";

/* ---------------- 6.1 Baseline ---------------- */

const BASE_WAYS = [
  { t: "A two-week time log", b: "Five people note start and end times for the task. Rough is fine." },
  { t: "System data", b: "Ticket times, CRM activity, queue length. Pull the last three months." },
  { t: "A quality sample", b: "Check 20 outputs against a short rubric: right, complete, on tone." },
  { t: "A three-question survey", b: "Time spent, frustration, confidence. Ask again at week 6." },
];

export function Baseline() {
  const [withBase, setWithBase] = useState(false);
  return (
    <div>
      <Head title="Measure before you start" />
      <div className={u.split}>
        <div className={m.baseCard}>
          <div className={m.baseSwitch}>
            <Toggle on={withBase} onClick={() => setWithBase((v) => !v)} label="Baseline captured in December" />
          </div>
          <div className={m.chart} aria-label="Minutes per customer email">
            <div className={m.col}>
              <span className={m.colVal}>{withBase ? "6.1 min" : "?"}</span>
              <motion.span className={m.colBar} initial={false} animate={{ height: withBase ? "80%" : "0%" }} />
              <span className={m.colLabel}>Before</span>
            </div>
            <div className={m.col}>
              <span className={m.colVal}>2.4 min</span>
              <span className={m.colBar} data-after style={{ height: "31%" }} />
              <span className={m.colLabel}>Week 6</span>
            </div>
          </div>
          <p className={m.verdict}>
            {withBase ? (
              <>
                <Pill tone="ok">61% faster</Pill> A number the sponsor can take to the board.
              </>
            ) : (
              <>
                <Pill tone="bad">No comparison</Pill> “It feels faster” is all anyone can say.
              </>
            )}
          </p>
        </div>
        <div className={u.stack}>
          <span className={u.detailKicker}>Four ways to get a baseline in two weeks</span>
          {BASE_WAYS.map((w) => (
            <div key={w.t} className={m.way}>
              <strong>{w.t}</strong>
              <span>{w.b}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 6.2 Metric ladder ---------------- */

const LADDER = [
  { t: "Adoption", q: "Are people using it?", metric: "Weekly active seats as a share of seats", target: "70% of seats", source: "Admin analytics", trap: "High adoption proves a habit. Value shows on the rungs above." },
  { t: "Engagement", q: "Are they using it for real work?", metric: "Messages per person per week; share using Projects, Skills or connectors", target: "25+ messages; 40% using a feature beyond chat", source: "Admin analytics", trap: "Volume rewards chatter. Look at which features grow." },
  { t: "Efficiency", q: "Is it saving time?", metric: "Hours saved per person per week, against the baseline", target: "3+ hours", source: "Time logs and system data, checked against surveys", trap: "Self-reported savings run high. Check a sample against system data." },
  { t: "Quality and outcomes", q: "Is the work better, and does the business notice?", metric: "Rework rate, satisfaction, and the KPI the goal named", target: "Same or better quality; the goal's number", source: "Your business systems", trap: "The hardest to measure and the one the board asks about. Name it on day one." },
];

export function Ladder() {
  const [i, setI] = useState(0);
  const l = LADDER[i];
  return (
    <div>
      <Head title="Four layers of metrics, climb all of them" />
      <div className={m.ladderRow}>
        <div className={m.ladder}>
          {LADDER.map((x, j) => (
            <button key={x.t} type="button" className={m.rung} aria-pressed={i === j} onClick={() => setI(j)} style={{ width: `${100 - j * 10}%` }}>
              <span className={m.rungNum}>{j + 1}</span>
              <span>
                <span className={m.rungTitle}>{x.t}</span>
                <span className={m.rungQ}>{x.q}</span>
              </span>
            </button>
          )).reverse()}
        </div>
        <Detail id={i} kicker={l.q} title={l.t} height={380}>
          <dl className={m.dl}>
            <dt>Measure</dt>
            <dd>{l.metric}</dd>
            <dt>Starting target</dt>
            <dd>{l.target}</dd>
            <dt>Where it comes from</dt>
            <dd>{l.source}</dd>
          </dl>
          <div className={u.tip}>
            <Icon name="alert" /> {l.trap}
          </div>
        </Detail>
      </div>
      <p className={u.disclaimer}>Starting targets from Anthropic's Claude Enterprise administrator guide. Set your own once you have a baseline.</p>
    </div>
  );
}

/* ---------------- 6.3 Usage dashboard ---------------- */

const WEEKS = [12, 18, 26, 34, 41, 47, 52, 55, 58, 61, 63, 66];
const DEPTS: { d: string; seats: number; active: number; note: string }[] = [
  { d: "Customer service", seats: 40, active: 37, note: "92% weekly active. The order-status pilot made it a habit. Ask their champion to present at the next show-and-tell." },
  { d: "Sales", seats: 60, active: 41, note: "68%. Rising since the CRM connector pilot. Next, check whether quotes per rep moved." },
  { d: "Finance", seats: 25, active: 9, note: "36%. Low. The team says month-end leaves no time for training: book a 45-minute session in the quiet week." },
  { d: "Warehouse office", seats: 30, active: 10, note: "33%. No champion since Raj moved teams. Name a new one before anything else." },
  { d: "HR", seats: 12, active: 8, note: "67%. The policy-answer pilot is being fixed. Usage dipped while the files were replaced." },
];

export function Dashboard() {
  const [d, setD] = useState(2);
  const dept = DEPTS[d];
  return (
    <div>
      <Head title="Read the usage dashboard like a manager" />
      <div className={m.dash}>
        <div className={m.panel}>
          <span className={m.panelTitle}>Weekly active seats, % of all seats</span>
          <div className={m.spark}>
            {WEEKS.map((w, i) => (
              <span key={i} style={{ height: `${w}%` }} data-last={i === WEEKS.length - 1 || undefined}>
                <em>{i === WEEKS.length - 1 ? `${w}%` : ""}</em>
              </span>
            ))}
          </div>
          <div className={m.axis}>
            <span>Week 1</span>
            <span>Week 12</span>
          </div>
        </div>
        <div className={m.panel}>
          <span className={m.panelTitle}>By department · click one</span>
          {DEPTS.map((x, j) => {
            const pct = Math.round((x.active / x.seats) * 100);
            return (
              <button key={x.d} type="button" className={m.dept} aria-pressed={d === j} onClick={() => setD(j)}>
                <span className={m.deptName}>{x.d}</span>
                <Bar value={pct} tone={pct >= 60 ? "ok" : "bad"} />
                <span className={m.deptPct}>{pct}%</span>
              </button>
            );
          })}
        </div>
        <Detail id={d} kicker="What to do with it" title={dept.d} height={300}>
          <p>{dept.note}</p>
        </Detail>
      </div>
      <p className={u.disclaimer}>Illustrative numbers. Team and Enterprise both include usage analytics; Enterprise also offers an Analytics API for your own dashboards.</p>
    </div>
  );
}

/* ---------------- 6.4 Time saved ---------------- */

export function TimeSaved() {
  const [people, setPeople] = useState(9);
  const [perWeek, setPerWeek] = useState(45);
  const [before, setBefore] = useState(6);
  const [after, setAfter] = useState(2);
  const [review, setReview] = useState(true);
  const reviewMin = 1;
  const saved = Math.max(0, before - after - (review ? reviewMin : 0));
  const hours = (people * perWeek * saved * 4.33) / 60;
  const naive = (people * perWeek * Math.max(0, before - after) * 4.33) / 60;
  const fields: [string, number, (n: number) => void, number, number, string][] = [
    ["People doing the task", people, setPeople, 1, 50, ""],
    ["Times per person per week", perWeek, setPerWeek, 1, 100, ""],
    ["Minutes each, before", before, setBefore, 1, 30, " min"],
    ["Minutes each, with Claude", after, setAfter, 0, 30, " min"],
  ];
  return (
    <div>
      <Head title="Count time saved honestly" />
      <div className={u.split}>
        <div className={m.calc}>
          {fields.map(([label, val, set, min, max, unit]) => (
            <label key={label} className={m.calcRow}>
              <span>{label}</span>
              <input type="range" min={min} max={max} value={val} onChange={(e) => set(Number(e.target.value))} aria-label={label} />
              <strong>
                {val}
                {unit}
              </strong>
            </label>
          ))}
          <Toggle on={review} onClick={() => setReview((v) => !v)} label="Count the reviewer's minute" desc="Someone reads each draft before it goes out" />
        </div>
        <div className={m.result}>
          <span className={u.detailKicker}>Hours saved per month</span>
          <motion.span key={Math.round(hours)} className={m.big} initial={{ opacity: 0.4 }} animate={{ opacity: 1 }}>
            {Math.round(hours)}
          </motion.span>
          <p className={m.compare}>{review ? `Without the review time you'd claim ${Math.round(naive)}. Report the lower number.` : "This leaves out review time. Turn it on before you report."}</p>
          <div className={u.tip}>
            <Icon name="alert" /> Hours saved only count if they go somewhere. Say where: more orders handled, shorter queues, less overtime.
          </div>
        </div>
      </div>
      <TryIt
        items={[
          { label: "Build the calculator", text: "Build an Artifact that calculates hours saved per month for a Claude use case: people, times per week, minutes before, minutes after, review minutes. Show the result with and without review time." },
        ]}
      />
    </div>
  );
}
