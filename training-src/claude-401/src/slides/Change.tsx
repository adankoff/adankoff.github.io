import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Chips, Detail, Pill, StepList } from "../components/Widgets";
import u from "./slides.module.css";
import h from "./Change.module.css";

/* ---------------- 7.1 Champions ---------------- */

const DEPTS: [string, number][] = [
  ["Customer service", 40],
  ["Sales", 60],
  ["Purchasing", 18],
  ["Finance", 25],
  ["Warehouse office", 30],
  ["HR", 12],
  ["IT", 14],
  ["Marketing", 10],
];

export function Champions() {
  const [per, setPer] = useState(1);
  const total = DEPTS.length * per;
  const tone = per === 0 ? "bad" : per === 1 ? "warn" : per <= 3 ? "ok" : "warn";
  const msg =
    per === 0
      ? "No champions: questions go to IT, and IT can't answer “how do I do my job with this?”."
      : per === 1
        ? "One per team: a single point of failure. When Raj moved teams, the warehouse office went quiet."
        : per <= 3
          ? "Two or three per department, as Anthropic's admin guide suggests. Cover holidays and month-end, and nobody carries it alone."
          : "More than that and the role gets diluted. Keep the network small enough to meet every two weeks.";
  return (
    <div>
      <Head title="Build a champions network" />
      <div className={h.champTop}>
        <span className={u.detailKicker}>Champions per department</span>
        <Chips label="Champions per department" items={[0, 1, 2, 3, 4].map((n) => ({ id: n, label: String(n) }))} active={per} onSelect={setPer} />
        <Pill tone={tone}>{total} champions for 209 seats</Pill>
      </div>
      <div className={h.org}>
        {DEPTS.map(([d, n]) => (
          <div key={d} className={h.dept}>
            <span className={h.deptName}>{d}</span>
            <span className={h.dots}>
              {Array.from({ length: Math.min(n, 30) }).map((_, i) => (
                <motion.span key={i} className={h.dot} data-champ={i < per || undefined} animate={{ scale: i < per ? 1.25 : 1 }} />
              ))}
            </span>
            <span className={h.deptN}>{n}</span>
          </div>
        ))}
      </div>
      <div className={h.champMsg}>
        <motion.p key={per} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {msg}
        </motion.p>
      </div>
      <p className={u.disclaimer}>Give champions early access, deeper training, a shared channel and protected time: two hours a week is a common start.</p>
    </div>
  );
}

/* ---------------- 7.2 30-60-90 ---------------- */

const PHASES = [
  {
    t: "Two weeks before",
    goal: "Ready to start",
    items: ["Identity, roles and capabilities set for the pilot stage", "Policy published, one page", "Champions trained and in their channel", "Baselines captured for the first use cases", "Announcement from the sponsor: why, what, where to get help"],
  },
  {
    t: "Days 1–30",
    goal: "Pilot: 50–100 people",
    items: ["All-pilot Claude 101 session, 45 minutes", "Office hours twice a week", "Two or three use-case pilots running", "Weekly check of usage and support questions", "Retro at day 30: what to fix before widening"],
  },
  {
    t: "Days 31–60",
    goal: "First departments",
    items: ["Department sessions on their own tasks", "Shared Projects and the first provisioned Skills", "Connectors approved from member requests", "Follow-up session 2–4 weeks after each launch", "Pilot results: scale, fix or stop"],
  },
  {
    t: "Days 61–90",
    goal: "Company-wide",
    items: ["Everyone invited; SSO enforced", "Next feature stage, such as Cowork for trained groups", "First value report to the sponsor", "Use-case pipeline open to all staff", "Plan the next 90 days from what you learned"],
  },
];

export function Plan90() {
  const [i, setI] = useState(1);
  const p = PHASES[i];
  return (
    <div>
      <Head title="The first 90 days" />
      <div className={h.road}>
        {PHASES.map((x, j) => (
          <button key={x.t} type="button" className={h.stage} aria-pressed={i === j} data-past={j < i || undefined} onClick={() => setI(j)}>
            <span className={h.stageT}>{x.t}</span>
            <span className={h.stageG}>{x.goal}</span>
          </button>
        ))}
      </div>
      <motion.ul key={i} className={h.checklist} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
        {p.items.map((it) => (
          <li key={it}>
            <Icon name="check" size={16} /> {it}
          </li>
        ))}
      </motion.ul>
      <TryIt
        items={[
          { label: "Draft our 90 days", text: "Draft a 30-60-90 day rollout plan for Claude at a [size] company with [departments]. Include setup two weeks before, a 50–100 person pilot, department waves, training sessions, and the measures we review at each stage. As a checklist." },
        ]}
      />
    </div>
  );
}

/* ---------------- 7.3 Training paths ---------------- */

const COURSES = [
  { id: "101", name: "Claude 101", what: "Prompts, Projects, Skills and Artifacts in the desktop app" },
  { id: "201", name: "Claude 201", what: "Build shared Projects, Skills and tools for your team" },
  { id: "301", name: "Claude 301", what: "Agents and automation: connectors, Cowork, scheduled tasks" },
  { id: "401", name: "Claude 401", what: "Lead adoption: this course" },
  { id: "fluency", name: "AI Fluency: Framework and foundations", what: "Anthropic Academy: delegation, description, discernment, diligence" },
  { id: "deploy", name: "Deploying Claude Enterprise with confidence", what: "Anthropic Academy: the admin decisions behind a rollout" },
];
const PATHS: { id: string; label: string; path: string[]; note: string }[] = [
  { id: "all", label: "Everyone", path: ["101", "fluency"], note: "A 45-minute live session plus the self-paced fluency course. Enough to use Claude safely and well." },
  { id: "power", label: "Power users", path: ["101", "fluency", "201"], note: "People who write the team's shared Projects and Skills." },
  { id: "champ", label: "Champions", path: ["101", "fluency", "201", "301"], note: "Deep enough to help others and to spot which tasks could be automated." },
  { id: "admin", label: "IT admins", path: ["101", "301", "401", "deploy"], note: "Product depth plus the admin decisions." },
  { id: "lead", label: "Leaders", path: ["101", "fluency", "401"], note: "Use it themselves first, then lead the program." },
];

export function Paths() {
  const [p, setP] = useState("champ");
  const path = PATHS.find((x) => x.id === p)!;
  return (
    <div>
      <Head title="A training path for each role" />
      <Chips label="Role" items={PATHS.map((x) => ({ id: x.id, label: x.label }))} active={p} onSelect={setP} />
      <div className={h.courses}>
        {COURSES.map((c) => {
          const n = path.path.indexOf(c.id);
          return (
            <div key={c.id} className={h.course} data-on={n >= 0 || undefined}>
              <span className={h.courseStep}>{n >= 0 ? n + 1 : ""}</span>
              <span className={h.courseName}>{c.name}</span>
              <span className={h.courseWhat}>{c.what}</span>
            </div>
          );
        })}
      </div>
      <div className={h.pathNote}>
        <motion.p key={p} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <strong>{path.label}:</strong> {path.note}
        </motion.p>
      </div>
    </div>
  );
}

/* ---------------- 7.4 Objections ---------------- */

const WORRIES = [
  { q: "“Is this going to replace my job?”", a: "Say what the company has decided, plainly. If the goal is more output with the same team, say so and show where saved hours go. Vague reassurance makes people more worried." },
  { q: "“It makes things up.”", a: "Sometimes, yes. That's why the policy has review tiers and why prompts ask for sources. Show a demo where Claude cites the clause, and one where the check catches an error." },
  { q: "“Is our data safe in it?”", a: "Show the data classes and the one-page policy. Explain that the company account isn't used for training by default and that admins control retention." },
  { q: "“I don't have time to learn this.”", a: "Start with one task they do every week. Ten minutes with a champion on their own work beats an hour of general training." },
  { q: "“My work is too specialised.”", a: "Ask them to bring a real example to office hours. Specialists often get the most from Projects loaded with their own reference files." },
  { q: "“Why not just use the free version at home?”", a: "Personal accounts don't have the company's data terms, retention or audit trail. Make the company account easier to get than the workaround." },
];

export function Worries() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Answer the worries people actually have" />
      <div className={u.split}>
        <StepList items={WORRIES.map((w) => ({ title: w.q }))} active={i} onSelect={setI} compact />
        <Detail id={i} kicker="How to answer" title={WORRIES[i].q} height={380}>
          <p className={h.answer}>{WORRIES[i].a}</p>
        </Detail>
      </div>
      <TryIt
        items={[
          { label: "Prepare a town hall", text: "I'm presenting our Claude rollout at a staff town hall. List the ten hardest questions staff are likely to ask, and draft a short, honest answer for each based on these facts: [paste policy and plan]. Flag any question I can't answer yet." },
        ]}
      />
    </div>
  );
}

/* ---------------- 7.5 Keep skills current ---------------- */

const RHYTHM = [
  { when: "Weekly", what: "Office hours", body: "Twice a week for the first 30–60 days, then weekly. Bring real work, leave with a working prompt.", col: 0 },
  { when: "Every 2 weeks", what: "Champions' call", body: "Share what worked, collect problems, agree what to escalate. 30 minutes.", col: 1 },
  { when: "Monthly", what: "Show-and-tell", body: "Two teams show one task, before and after. The best recruiting tool you have.", col: 2 },
  { when: "Monthly", what: "What's new digest", body: "One email from IT: new features, what's switched on, one tip. Anthropic ships often; filter it for your people.", col: 2 },
  { when: "Quarterly", what: "Re-score and review", body: "Re-score parked ideas, check Skills still match the process, review the policy and the value report.", col: 3 },
];

export function Rhythm() {
  const [i, setI] = useState(2);
  return (
    <div>
      <Head title="Keep skills current after launch" />
      <div className={h.cal}>
        {["Weekly", "Every 2 weeks", "Monthly", "Quarterly"].map((col, c) => (
          <div key={col} className={h.calCol}>
            <span className={h.calHead}>{col}</span>
            {RHYTHM.map((r, j) =>
              r.col === c ? (
                <button key={r.what} type="button" className={h.event} aria-pressed={i === j} onClick={() => setI(j)}>
                  <Icon name="calendar" size={16} /> {r.what}
                </button>
              ) : null,
            )}
          </div>
        ))}
      </div>
      <Detail id={i} kicker={RHYTHM[i].when} title={RHYTHM[i].what} height={160}>
        <p className={h.answer}>{RHYTHM[i].body}</p>
      </Detail>
    </div>
  );
}
