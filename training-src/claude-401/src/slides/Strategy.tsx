import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Detail, Pill, Chips } from "../components/Widgets";
import u from "./slides.module.css";
import s from "./Strategy.module.css";

/* ---------------- 1.1 Where AI pays off ---------------- */

type Quad = "start" | "review" | "self" | "later";
const QUADS: Record<Quad, { title: string; body: string }> = {
  start: { title: "Start here", body: "It happens often and a person can check the result in a minute. Wins show up in weeks and mistakes are cheap to catch." },
  review: { title: "Pilot with a review step", body: "It happens often, so the payoff is big, but errors are hard to spot. Pilot it with a named reviewer and a sample check." },
  self: { title: "Let people use it on their own", body: "Rare work that is easy to check. Not worth a project, but worth showing in training so people try it." },
  later: { title: "Leave for later", body: "Rare and hard to check. Little payoff, real risk. Come back when the easier work is running." },
};
const TASKS: { name: string; freq: number; check: number; note: string }[] = [
  { name: "Draft replies to routine customer emails", freq: 0.88, check: 0.82, note: "About 400 a week in customer service. A rep reads each draft before it goes." },
  { name: "Write the weekly status report", freq: 0.7, check: 0.9, note: "Every manager, every Friday. The manager knows at a glance if it's right." },
  { name: "Answer staff questions on HR policy", freq: 0.82, check: 0.3, note: "Frequent, but a wrong answer on leave or pay is costly and hard to spot." },
  { name: "Check supplier contracts before renewal", freq: 0.58, check: 0.42, note: "Sixty contracts a year. Clause numbers make answers checkable, but only by someone who reads the clause." },
  { name: "Translate product sheets for Quebec", freq: 0.4, check: 0.68, note: "A bilingual reviewer can check a page quickly." },
  { name: "Draft the annual board memo", freq: 0.1, check: 0.62, note: "Once a year. The CFO reads every word anyway." },
  { name: "Forecast next year's demand by region", freq: 0.14, check: 0.16, note: "Rare, and a wrong forecast only shows up months later." },
];
const quadOf = (t: { freq: number; check: number }): Quad => (t.freq >= 0.5 ? (t.check >= 0.5 ? "start" : "review") : t.check >= 0.5 ? "self" : "later");

export function Payoff() {
  const [i, setI] = useState(0);
  const t = TASKS[i];
  const q = quadOf(t);
  return (
    <div>
      <Head title="Where AI pays off first" />
      <div className={s.payoff}>
        <div className={s.matrix} role="group" aria-label="Tasks placed by how often they happen and how easy the result is to check">
          <span className={s.axisY}>Easy to check →</span>
          <span className={s.axisX}>Happens often →</span>
          {(["self", "start", "later", "review"] as Quad[]).map((k) => (
            <div key={k} className={s.quad} data-on={q === k || undefined} data-q={k}>
              <span>{QUADS[k].title}</span>
            </div>
          ))}
          {TASKS.map((x, j) => (
            <motion.button
              key={x.name}
              type="button"
              className={s.dot}
              aria-pressed={i === j}
              aria-label={x.name}
              onClick={() => setI(j)}
              style={{ left: `${x.freq * 100}%`, top: `${(1 - x.check) * 100}%` }}
              animate={{ scale: i === j ? 1.25 : 1 }}
            >
              {j + 1}
            </motion.button>
          ))}
        </div>
        <div className={u.stack}>
          <ol className={s.taskList}>
            {TASKS.map((x, j) => (
              <li key={x.name}>
                <button type="button" className={s.task} aria-pressed={i === j} onClick={() => setI(j)}>
                  <span className={s.taskNum}>{j + 1}</span> {x.name}
                </button>
              </li>
            ))}
          </ol>
          <Detail id={i} kicker={t.name} title={QUADS[q].title} height={268}>
            <p>{t.note}</p>
            <p className={s.muted}>{QUADS[q].body}</p>
          </Detail>
        </div>
      </div>
      <TryIt
        items={[
          { label: "Map your team's tasks", text: "I manage a team of [size] doing [work]. Interview me one question at a time about our weekly tasks, then place each on a grid: how often it happens, and how easy the result is to check." },
          { label: "Pick the first three", text: "From this task list, pick three to try with Claude first. Favour tasks that happen weekly and that a person can check in under five minutes. Say why for each." },
        ]}
      />
    </div>
  );
}

/* ---------------- 1.2 Where it doesn't pay off ---------------- */

const TRAPS = [
  { title: "The process is broken", body: "Handoffs are unclear and steps get skipped.", fix: "Claude makes a broken process faster, so the mess arrives sooner. Map the process and fix the handoffs, then add Claude to the steps that are left." },
  { title: "Nobody owns the result", body: "No one person answers for the output.", fix: "Name an owner before the pilot. Without one, nobody checks the drafts, nobody measures, and the pilot fades out." },
  { title: "Claude can't reach the data", body: "It lives on paper or in a system with no connector.", fix: "Check access first: an approved connector, an export people may upload, or a Project with the files. If none is allowed, pick another use case." },
  { title: "The law reserves the decision", body: "Credit, hiring, medical or legal calls.", fix: "Claude can gather facts and draft the reasoning. A qualified person makes and signs the decision, and your policy says so in writing." },
  { title: "It happens twice a year", body: "Low volume, so little time to win back.", fix: "Leave it to people who want to try it. Spend rollout effort on the weekly work." },
  { title: "Errors are costly and hidden", body: "A wrong number may not surface for months.", fix: "Only with a review step a specialist owns, a sample audit, and a rule for what Claude may not change. Usually not a first pilot." },
];

export function Traps() {
  const [i, setI] = useState(0);
  const t = TRAPS[i];
  return (
    <div>
      <Head title="Where it doesn't pay off yet" />
      <div className={u.split}>
        <div className={s.traps}>
          {TRAPS.map((x, j) => (
            <button key={x.title} type="button" className={s.trap} aria-pressed={i === j} onClick={() => setI(j)}>
              <Icon name="alert" size={18} />
              <span className={s.trapTitle}>{x.title}</span>
              <span className={s.trapBody}>{x.body}</span>
            </button>
          ))}
        </div>
        <Detail id={i} kicker="Fix this first" title={t.title} height={330}>
          <p>{t.fix}</p>
        </Detail>
      </div>
      <TryIt
        items={[
          { label: "Stress-test an idea", text: "Here's a use case I want to pilot with Claude: [describe it]. Check it against these warning signs: broken process, no owner, data out of reach, a decision the law reserves for a person, low volume, costly hidden errors. Which apply?" },
        ]}
      />
    </div>
  );
}

/* ---------------- 1.3 Three kinds of value ---------------- */

const VALUE = [
  {
    id: "personal",
    label: "Personal productivity",
    example: "Sam in purchasing drafts supplier emails and summarizes contracts in minutes instead of an hour.",
    measure: "Minutes saved per task, from a two-week time log before and after.",
    when: "Weeks 1–6",
    lead: "Each person, with a champion's help",
    depth: 1,
  },
  {
    id: "team",
    label: "Team workflows",
    example: "Customer service uses a shared Project and a reply Skill. Every rep's draft follows the same policy and tone.",
    measure: "Turnaround time and rework rate for the whole queue.",
    when: "Months 2–4",
    lead: "Team manager and champion",
    depth: 2,
  },
  {
    id: "new",
    label: "New capabilities",
    example: "Sales gets a quote assistant that checks stock, price rules and margin before a rep sends a quote.",
    measure: "A business result: quotes per rep, win rate, margin.",
    when: "Months 4–12",
    lead: "Executive sponsor, with IT building it",
    depth: 3,
  },
];

export function Value() {
  const [i, setI] = useState(0);
  const v = VALUE[i];
  return (
    <div>
      <Head title="Three kinds of value, three timelines" />
      <div className={s.valueTabs}>
        {VALUE.map((x, j) => (
          <button key={x.id} type="button" className={s.valueTab} aria-pressed={i === j} onClick={() => setI(j)}>
            <span className={s.valueBars} aria-hidden="true">
              {[1, 2, 3].map((d) => (
                <span key={d} data-on={d <= x.depth || undefined} />
              ))}
            </span>
            {x.label}
          </button>
        ))}
      </div>
      <motion.div key={v.id} className={s.valueGrid} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {[
          ["Example at Lakeshore", v.example],
          ["How you measure it", v.measure],
          ["When it shows up", v.when],
          ["Who leads it", v.lead],
        ].map(([k, val]) => (
          <div key={k} className={s.valueCell}>
            <span className={u.detailKicker}>{k}</span>
            <p>{val}</p>
          </div>
        ))}
      </motion.div>
      <p className={u.disclaimer}>Most rollouts start with personal productivity because it pays back first. Plan for all three, or the program stalls at “people like it”.</p>
    </div>
  );
}

/* ---------------- 1.4 Goals you can check ---------------- */

const GOALS = [
  {
    vague: "Become an AI-first company.",
    sharp: "Cut the time to answer a customer email from 6 hours to 2 by the end of Q3, with the same satisfaction score.",
  },
  {
    vague: "Use AI to make sales more productive.",
    sharp: "Raise quotes sent per rep from 18 to 25 a week by March, measured in the CRM, with margin no lower.",
  },
  {
    vague: "Get everyone using Claude.",
    sharp: "70% of licensed staff use Claude at least weekly by day 90, from the admin usage report.",
  },
];
const TESTS = ["A number to hit", "A starting point", "A date", "Where the number comes from", "What must not get worse"];
const HITS: boolean[][] = [
  [true, true, true, false, true],
  [true, true, true, true, true],
  [true, false, true, true, false],
];

export function Goals() {
  const [g, setG] = useState(0);
  const [sharp, setSharp] = useState(false);
  const goal = GOALS[g];
  return (
    <div>
      <Head title="Set goals someone can check" />
      <Chips label="Goal" items={GOALS.map((_, i) => ({ id: i, label: `Goal ${i + 1}` }))} active={g} onSelect={(i) => setG(i)} />
      <div className={s.goalRow}>
        <div className={s.goalCard} data-sharp={sharp || undefined}>
          <div className={s.goalSwitch}>
            <button type="button" className={u.chip} aria-pressed={!sharp} onClick={() => setSharp(false)}>
              As first written
            </button>
            <button type="button" className={u.chip} aria-pressed={sharp} onClick={() => setSharp(true)}>
              Rewritten
            </button>
          </div>
          <motion.p key={`${g}${sharp}`} className={s.goalText} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            “{sharp ? goal.sharp : goal.vague}”
          </motion.p>
        </div>
        <ul className={s.tests}>
          {TESTS.map((t, i) => {
            const ok = sharp && HITS[g][i];
            return (
              <li key={t} data-ok={ok || undefined}>
                <span className={s.testBox}>{ok ? <Icon name="check" size={14} stroke={2.4} /> : <Icon name="x" size={12} />}</span>
                {t}
              </li>
            );
          })}
          <li className={s.testScore}>
            <Pill tone={sharp ? "ok" : "bad"}>{sharp ? `${HITS[g].filter(Boolean).length} of 5` : "0 of 5"}</Pill>
          </li>
        </ul>
      </div>
      <TryIt
        items={[
          { label: "Sharpen a goal", text: "Rewrite this AI goal so someone could check it: “[your goal]”. Give it a number, a starting point, a date, where the number comes from, and what must not get worse. Ask me for anything you don't know." },
        ]}
      />
    </div>
  );
}

