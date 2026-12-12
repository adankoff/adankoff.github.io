import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Bar, Chips, Detail, Pill, type Tone } from "../components/Widgets";
import u from "./slides.module.css";
import c from "./UseCases.module.css";

/* ---------------- 2.1 Intake form ---------------- */

const FIELDS = [
  { label: "The task, and who does it today", value: "Answer “where is my order?” emails. Customer service, 9 reps.", why: "Names a real task and a real team. Ideas like “use AI for marketing” can't be scored." },
  { label: "How often", value: "About 400 a week", why: "Volume is the biggest driver of value. Ask for a count." },
  { label: "Time per task today", value: "6 minutes on average, from a one-week log", why: "This is the baseline. Without it, nobody can show the time saved later." },
  { label: "How a person checks the result", value: "The rep reads the draft and the tracking page before sending", why: "If nobody can say how they'd check it, the idea belongs in “leave for later”." },
  { label: "Data it needs, and its class", value: "Order status and tracking: Internal. Customer name and address: Confidential", why: "Tells security and IT early whether a connector or a data rule is involved." },
  { label: "Owner", value: "Jordan Lee, customer service manager", why: "One person who will run the pilot, measure it and say whether it worked." },
];

export function Intake() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Collect ideas with one short form" />
      <div className={u.split}>
        <div className={c.form} role="group" aria-label="Drawing of a use-case intake form">
          <div className={c.formHead}>
            <Icon name="doc" /> New use-case idea <Pill tone="accent">#14</Pill>
          </div>
          {FIELDS.map((f, j) => (
            <button key={f.label} type="button" className={c.field} aria-pressed={i === j} onClick={() => setI(j)}>
              <span className={c.fieldLabel}>{f.label}</span>
              <span className={c.fieldValue}>{f.value}</span>
            </button>
          ))}
        </div>
        <Detail id={i} kicker="Why the form asks" title={FIELDS[i].label} height={340}>
          <p>{FIELDS[i].why}</p>
          <div className={u.tip}>
            <Icon name="users" /> Champions help people fill it in. Six questions take ten minutes.
          </div>
        </Detail>
      </div>
      <TryIt
        items={[
          { label: "Draft your intake form", text: "Draft a one-page form our staff can use to suggest a task for Claude. Ask for: the task and team, how often, time per task today, how a person would check the result, the data it needs, and an owner. Add one example answer per field." },
        ]}
      />
    </div>
  );
}

/* ---------------- 2.2 Scorecard ---------------- */

const CRIT = [
  { id: "value", label: "Value", hint: "Volume × time saved" },
  { id: "check", label: "Easy to check", hint: "A person can verify it fast" },
  { id: "data", label: "Data ready", hint: "Claude can reach it, and the policy allows it" },
  { id: "owner", label: "Owner keen", hint: "Someone will run it" },
  { id: "risk", label: "Low risk", hint: "A mistake is cheap and visible" },
] as const;
type Scores = Record<(typeof CRIT)[number]["id"], number>;
const IDEAS: { name: string; s: Scores }[] = [
  { name: "“Where is my order?” replies", s: { value: 5, check: 4, data: 4, owner: 5, risk: 4 } },
  { name: "HR policy answers for staff", s: { value: 4, check: 2, data: 3, owner: 3, risk: 2 } },
  { name: "Demand forecast by region", s: { value: 3, check: 1, data: 2, owner: 2, risk: 2 } },
];

export function Score() {
  const [idea, setIdea] = useState(0);
  const [scores, setScores] = useState<Scores[]>(IDEAS.map((x) => ({ ...x.s })));
  const s = scores[idea];
  const total = Object.values(s).reduce((a, b) => a + b, 0);
  const verdict: [string, Tone] = total >= 20 ? ["Pilot next", "ok"] : total >= 14 ? ["Fix the weak spots, then re-score", "warn"] : ["Park it", "bad"];
  const set = (k: keyof Scores, v: number) => setScores((all) => all.map((x, i) => (i === idea ? { ...x, [k]: v } : x)));
  return (
    <div>
      <Head title="Score every idea the same way" />
      <Chips label="Idea" items={IDEAS.map((x, i) => ({ id: i, label: x.name }))} active={idea} onSelect={setIdea} />
      <div className={c.scoreRow}>
        <div className={c.sliders}>
          {CRIT.map((k) => (
            <label key={k.id} className={c.slider}>
              <span className={c.sliderText}>
                <strong>{k.label}</strong>
                <span>{k.hint}</span>
              </span>
              <input type="range" min={1} max={5} value={s[k.id]} onChange={(e) => set(k.id, Number(e.target.value))} aria-label={k.label} />
              <span className={c.sliderNum}>{s[k.id]}</span>
            </label>
          ))}
        </div>
        <div className={c.scoreCard}>
          <span className={u.detailKicker}>Total, out of 25</span>
          <motion.span key={total} className={c.total} initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
            {total}
          </motion.span>
          <Bar value={total} max={25} tone={verdict[1]} />
          <span className={c.verdict}>
            <Pill tone={verdict[1]}>{verdict[0]}</Pill>
          </span>
          <p className={c.small}>20 or more: pilot. 14 to 19: fix what scored low. Under 14: park it and re-score next quarter.</p>
        </div>
      </div>
      <TryIt
        items={[
          { label: "Score our ideas", text: "Here are our use-case ideas: [paste the list]. Score each 1–5 on value, easy to check, data ready, owner keen and low risk. Show a table sorted by total, and say which score you're least sure of." },
        ]}
      />
    </div>
  );
}

/* ---------------- 2.3 Pipeline ---------------- */

const STAGES = [
  { id: "idea", label: "Idea", gate: "The intake form is complete and has an owner.", cards: ["Supplier email triage", "Job ad drafts", "Meeting summaries"] },
  { id: "scored", label: "Scored", gate: "Scores 20+ on the scorecard. Security has checked the data class.", cards: ["HR policy answers", "Contract renewal check"] },
  { id: "pilot", label: "Pilot", gate: "A pilot charter with a baseline, a success measure and a stop rule. 4–6 weeks, one team.", cards: ["“Where is my order?” replies"] },
  { id: "rollout", label: "Rollout", gate: "The pilot hit its measure. Training, a shared Project or Skill, and an owner for upkeep are ready.", cards: ["Weekly status reports"] },
  { id: "stopped", label: "Stopped", gate: "Write one line on why. Stopped ideas teach the next round.", cards: ["Demand forecast"] },
];

export function Pipeline() {
  const [i, setI] = useState(2);
  return (
    <div>
      <Head title="From idea to pilot to rollout" />
      <div className={c.board} role="group" aria-label="Use-case pipeline board">
        {STAGES.map((st, j) => (
          <button key={st.id} type="button" className={c.col} aria-pressed={i === j} onClick={() => setI(j)} data-stop={st.id === "stopped" || undefined}>
            <span className={c.colHead}>
              {st.label} <span className={c.count}>{st.cards.length}</span>
            </span>
            {st.cards.map((card) => (
              <span key={card} className={c.card}>
                {card}
              </span>
            ))}
          </button>
        ))}
      </div>
      <div className={c.gate}>
        <span className={c.gateIcon}>
          <Icon name="flag" />
        </span>
        <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span className={u.detailKicker}>To enter “{STAGES[i].label}”</span>
          <p className={c.gateText}>{STAGES[i].gate}</p>
        </motion.div>
      </div>
      <p className={u.disclaimer}>Keep two or three pilots running at once. More than that and nobody has time to measure them.</p>
    </div>
  );
}

/* ---------------- 2.4 Pilot charter ---------------- */

const CHARTER = [
  { k: "Owner", weak: "The AI working group", strong: "Jordan Lee, customer service manager" },
  { k: "Who's in it", weak: "Anyone who wants to try", strong: "9 reps on the order-status queue, plus one champion" },
  { k: "How long", weak: "Until it's working", strong: "6 weeks: Jan 12 to Feb 20" },
  { k: "Baseline", weak: "It takes too long now", strong: "6.1 min per email and 4% reopened, from the Dec time log" },
  { k: "Success measure", weak: "Staff like it", strong: "Under 3 min per email with reopen rate at or below 4%" },
  { k: "Review rule", weak: "Use common sense", strong: "Reps read every draft. The champion audits 20 a week." },
  { k: "Stop rule", weak: "(none)", strong: "Stop if reopen rate passes 6% for two weeks running" },
];

export function Charter() {
  const [strong, setStrong] = useState<boolean[]>(CHARTER.map(() => false));
  const n = strong.filter(Boolean).length;
  return (
    <div>
      <Head title="Write a pilot charter that can fail" />
      <div className={c.charterTop}>
        <span className={c.small}>Click a line to rewrite it.</span>
        <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setStrong(CHARTER.map(() => n < CHARTER.length))}>
          {n < CHARTER.length ? "Rewrite all" : "Show the first draft"}
        </button>
        <Pill tone={n === CHARTER.length ? "ok" : "warn"}>
          {n} of {CHARTER.length} lines checkable
        </Pill>
      </div>
      <div className={c.charter}>
        {CHARTER.map((row, j) => (
          <button key={row.k} type="button" className={c.charterRow} aria-pressed={strong[j]} onClick={() => setStrong((a) => a.map((v, i) => (i === j ? !v : v)))}>
            <span className={c.charterKey}>{row.k}</span>
            <motion.span key={String(strong[j])} className={c.charterVal} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {strong[j] ? row.strong : row.weak}
            </motion.span>
            <span className={c.charterMark}>{strong[j] ? <Icon name="check" size={16} stroke={2.4} /> : <Icon name="alert" size={16} />}</span>
          </button>
        ))}
      </div>
      <TryIt
        items={[
          { label: "Draft a pilot charter", text: "Draft a one-page pilot charter for using Claude on [task] in [team]. Include owner, who's in it, dates, baseline, success measure, review rule and a stop rule. Mark every number I still need to supply." },
        ]}
      />
    </div>
  );
}

/* ---------------- 2.5 Scale, fix or stop ---------------- */

type Call = "scale" | "fix" | "stop";
const RESULTS: { name: string; rows: [string, string, string, Tone][]; answer: Call; why: string }[] = [
  {
    name: "Order-status replies",
    rows: [
      ["Minutes per email", "6.1", "2.4", "ok"],
      ["Reopen rate", "4.0%", "3.6%", "ok"],
      ["Reps using it weekly", "–", "9 of 9", "ok"],
    ],
    answer: "scale",
    why: "It beat the success measure and quality held. Turn the Project into a Skill, train the next queue, name someone to keep it up to date.",
  },
  {
    name: "HR policy answers",
    rows: [
      ["Minutes per answer", "12", "5", "ok"],
      ["Answers HR had to correct", "–", "14%", "bad"],
      ["Staff using it weekly", "–", "62%", "ok"],
    ],
    answer: "fix",
    why: "Fast and popular, but one answer in seven was wrong. The policy files in the Project were out of date. Replace them, add “cite the section”, run 3 more weeks.",
  },
  {
    name: "Regional demand forecast",
    rows: [
      ["Hours per forecast", "16", "14", "warn"],
      ["Error vs actual", "11%", "13%", "bad"],
      ["Analysts using it", "–", "1 of 4", "bad"],
    ],
    answer: "stop",
    why: "Little time saved, accuracy worse, and the team didn't adopt it. Write down why and free the slot for the next idea.",
  },
];

export function Decide() {
  const [r, setR] = useState(0);
  const [pick, setPick] = useState<(Call | null)[]>([null, null, null]);
  const res = RESULTS[r];
  const p = pick[r];
  return (
    <div>
      <Head title="Scale it, fix it or stop it" />
      <Chips label="Pilot" items={RESULTS.map((x, i) => ({ id: i, label: x.name }))} active={r} onSelect={setR} />
      <div className={c.decide}>
        <table className={c.results}>
          <thead>
            <tr>
              <th>Measure</th>
              <th>Before</th>
              <th>Week 6</th>
            </tr>
          </thead>
          <tbody>
            {res.rows.map(([m, b, a, tone]) => (
              <tr key={m}>
                <td>{m}</td>
                <td>{b}</td>
                <td>
                  <Pill tone={tone}>{a}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className={c.decideSide}>
          <span className={u.detailKicker}>Your call</span>
          <div className={u.chips}>
            {(["scale", "fix", "stop"] as Call[]).map((call) => (
              <button
                key={call}
                type="button"
                className={u.chip}
                aria-pressed={p === call}
                data-result={p === call ? (call === res.answer ? "ok" : "bad") : undefined}
                onClick={() => setPick((a) => a.map((v, i) => (i === r ? call : v)))}
              >
                {call === "scale" ? "Scale" : call === "fix" ? "Fix and re-run" : "Stop"}
              </button>
            ))}
          </div>
          <div className={c.why}>
            {p ? (
              <motion.p key={`${r}${p}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <span className={p === res.answer ? u.ok : u.bad}>{p === res.answer ? "Agreed. " : "Look again. "}</span>
                {p === res.answer ? res.why : "Compare the quality line with the speed line before deciding."}
              </motion.p>
            ) : (
              <p className={c.small}>Read the numbers, then pick.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
