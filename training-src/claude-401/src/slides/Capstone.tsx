import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useDeck } from "../deck";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Detail, Pill } from "../components/Widgets";
import u from "./slides.module.css";
import p from "./Capstone.module.css";

const KEY = "c401:capstone";

function useChoices() {
  const [choices, setChoices] = useState<(number | null)[]>(() => {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (Array.isArray(raw) && raw.length === DECISIONS.length) return raw.map((v) => (typeof v === "number" ? v : null));
    } catch {
      /* ignore */
    }
    return DECISIONS.map(() => null);
  });
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(choices));
    } catch {
      /* storage blocked */
    }
  }, [choices]);
  return [choices, setChoices] as const;
}

/* ---------------- 8.1 The brief ---------------- */

const FACTS: { icon: IconName; label: string; value: string; means: string }[] = [
  { icon: "users", label: "People", value: "320 staff in 4 offices", means: "Over Team's 150-person range, so Enterprise. Big enough for a 60-person pilot." },
  { icon: "shield", label: "Regulated", value: "Provincially licensed insurance broker", means: "Expect the regulator to ask how advice is reviewed. Advice to clients needs expert sign-off." },
  { icon: "lock", label: "Data", value: "Client names, addresses, policy and some health details", means: "Health details are Restricted. Client personal data is Confidential: approved Projects only." },
  { icon: "alert", label: "Already happening", value: "About 40 staff use personal AI accounts", means: "Shadow use. Domain capture brings accounts on the company domain into the org; the policy and a fast rollout do the rest." },
  { icon: "target", label: "CEO's ask", value: "“Renewals take too long.”", means: "Renewal letters: 600 a month at 40 minutes each, easy for a broker to check. A strong first use case." },
  { icon: "server", label: "Systems", value: "File storage, email, a broker system with no connector", means: "Start with documents and a read-only file storage connector. The broker system waits." },
];

export function Brief() {
  const [i, setI] = useState(4);
  return (
    <div>
      <Head title="Capstone: plan the rollout at Cedar & Lane" />
      <div className={p.briefRow}>
        <div className={p.facts}>
          <div className={p.company}>
            <span className={p.logo}>C&amp;L</span>
            <span>
              <strong>Cedar &amp; Lane Insurance Brokers</strong>
              <span>A fictional mid-size broker. You lead its Claude rollout.</span>
            </span>
          </div>
          {FACTS.map((f, j) => (
            <button key={f.label} type="button" className={p.fact} aria-pressed={i === j} onClick={() => setI(j)}>
              <Icon name={f.icon} size={18} />
              <span className={p.factLabel}>{f.label}</span>
              <span className={p.factValue}>{f.value}</span>
            </button>
          ))}
        </div>
        <Detail id={i} kicker="What it means for the plan" title={FACTS[i].label} height={420}>
          <p className={p.big}>{FACTS[i].means}</p>
        </Detail>
      </div>
    </div>
  );
}

/* ---------------- 8.2 Build the plan ---------------- */

interface Option {
  label: string;
  plan: string;
  score: 0 | 1 | 2;
  why: string;
}
const DECISIONS: { q: string; short: string; opts: Option[] }[] = [
  {
    q: "Which plan?",
    short: "Plan",
    opts: [
      { label: "Enterprise", plan: "Claude Enterprise, SSO with SCIM, domain capture after notice", score: 2, why: "320 people, a regulator and shadow accounts: you need audit logs, retention and domain capture." },
      { label: "Team", plan: "Claude Team", score: 0, why: "Team is for up to 150 people and has no audit logs or custom retention." },
      { label: "Wait a year", plan: "No rollout this year", score: 0, why: "The 40 personal accounts don't wait. Shadow use grows without a company option." },
    ],
  },
  {
    q: "First use case?",
    short: "First use case",
    opts: [
      { label: "Renewal letters", plan: "Renewal letters: 600 a month, broker reviews each", score: 2, why: "Frequent, slow today, and a broker can check a letter in two minutes." },
      { label: "Claims decisions", plan: "Claims approval suggestions", score: 0, why: "A decision with legal duties and hard-to-see errors. Not a first pilot." },
      { label: "Let teams choose", plan: "Each team picks its own", score: 1, why: "Gets ideas flowing, but nothing gets measured. Use the intake form and pick two." },
    ],
  },
  {
    q: "Pilot group?",
    short: "Pilot",
    opts: [
      { label: "60 people, 6 champions", plan: "60 people from renewals and service, 6 champions, 6 weeks", score: 2, why: "In Anthropic's 50–100 range, with champions in every pilot team." },
      { label: "All 320 at once", plan: "Everyone on day one", score: 0, why: "No time to fix problems before they reach everyone, and no comparison group." },
      { label: "IT only", plan: "The 8-person IT team", score: 1, why: "Safe, but IT doesn't write renewal letters. You learn little about the use case." },
    ],
  },
  {
    q: "Data rule?",
    short: "Data rule",
    opts: [
      { label: "Classes with a clear rule", plan: "Client data Confidential: approved Projects only. Health details Restricted.", score: 2, why: "People can apply it in a second, and it lets renewal letters happen." },
      { label: "No client data at all", plan: "No client data in Claude", score: 1, why: "Safe, but renewal letters need the client's name and policy. The pilot can't run." },
      { label: "Trust people", plan: "No written rule", score: 0, why: "The regulator will ask for the rule. So will staff." },
    ],
  },
  {
    q: "Connectors at launch?",
    short: "Connectors",
    opts: [
      { label: "File storage, read only", plan: "File storage connector, read only; requests reviewed monthly", score: 2, why: "Reaches the policy documents letters need, with nothing that writes or sends." },
      { label: "Everything, write on", plan: "All directory connectors, all tools on", score: 0, why: "Widest possible reach and prompt-injection exposure on day one." },
      { label: "None, ever", plan: "No connectors", score: 1, why: "Safe for a pilot, but people will copy and paste instead. Plan when to add them." },
    ],
  },
  {
    q: "Success measure?",
    short: "Success measure",
    opts: [
      { label: "Time, quality and use", plan: "Letter time 40 → 15 min, error rate no higher, 70% weekly active by day 90", score: 2, why: "A baseline, a target, a quality guard and adoption. Someone can check every part." },
      { label: "Staff satisfaction", plan: "Staff like it", score: 0, why: "Useful to know, but nobody can check it against a goal." },
      { label: "Number of chats", plan: "Total chats per month", score: 0, why: "Measures activity. Value needs a baseline and a target." },
    ],
  },
];

export function Build() {
  const [choices, setChoices] = useChoices();
  const [cur, setCur] = useState(() => Math.max(0, choices.findIndex((c) => c === null)));
  const d = DECISIONS[cur];
  const pick = choices[cur];
  const score = choices.reduce<number>((a, c, i) => a + (c === null ? 0 : DECISIONS[i].opts[c].score), 0);
  return (
    <div>
      <Head title="Build the one-page rollout plan" />
      <div className={p.buildRow}>
        <div className={p.builder}>
          <div className={p.qTabs}>
            {DECISIONS.map((x, j) => (
              <button key={x.q} type="button" className={p.qTab} aria-pressed={cur === j} data-done={choices[j] !== null || undefined} onClick={() => setCur(j)}>
                {j + 1}
              </button>
            ))}
          </div>
          <h2 className={p.q}>{d.q}</h2>
          <div className={p.opts}>
            {d.opts.map((o, k) => (
              <button
                key={o.label}
                type="button"
                className={p.opt}
                aria-pressed={pick === k}
                data-score={pick === k ? o.score : undefined}
                onClick={() => setChoices((c) => c.map((v, j) => (j === cur ? k : v)))}
              >
                {o.label}
              </button>
            ))}
          </div>
          <div className={p.feedback}>
            {pick !== null ? (
              <motion.p key={`${cur}${pick}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <Pill tone={d.opts[pick].score === 2 ? "ok" : d.opts[pick].score === 1 ? "warn" : "bad"}>{d.opts[pick].score === 2 ? "Strong" : d.opts[pick].score === 1 ? "Workable" : "Risky"}</Pill> {d.opts[pick].why}
              </motion.p>
            ) : (
              <p className={p.muted}>Pick one.</p>
            )}
          </div>
          <button type="button" className={u.btn} onClick={() => setCur((c) => Math.min(DECISIONS.length - 1, c + 1))} disabled={cur === DECISIONS.length - 1}>
            Next decision <Icon name="arrowRight" />
          </button>
        </div>
        <PlanPage choices={choices} score={score} />
      </div>
    </div>
  );
}

function PlanPage({ choices, score }: { choices: (number | null)[]; score: number }) {
  return (
    <div className={p.page} data-print>
      <div className={p.pageHead}>
        <strong>Claude rollout plan · Cedar &amp; Lane</strong>
        <Pill tone={score >= 11 ? "ok" : score >= 8 ? "warn" : "muted"}>
          {score} / {DECISIONS.length * 2}
        </Pill>
      </div>
      <dl className={p.planList}>
        {DECISIONS.map((x, j) => {
          const c = choices[j];
          return (
            <div key={x.q} data-score={c === null ? undefined : x.opts[c].score}>
              <dt>{x.short}</dt>
              <dd>{c === null ? "…" : x.opts[c].plan}</dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}

/* ---------------- 8.3 Review it ---------------- */

const CHECKS: { t: string; ok: (c: (number | null)[]) => boolean; fix: string }[] = [
  { t: "The plan has the controls the regulator will ask about", ok: (c) => c[0] === 0, fix: "Choose Enterprise for audit logs and retention." },
  { t: "The first use case is frequent and easy to check", ok: (c) => c[1] === 0, fix: "Pick renewal letters, or score the team ideas first." },
  { t: "The pilot is big enough to learn from and small enough to fix", ok: (c) => c[2] === 0, fix: "50–100 people, with champions in each team." },
  { t: "People get a data rule they can apply in a second", ok: (c) => c[3] === 0, fix: "Map client data to a class with a rule." },
  { t: "Connectors start with the least access that works", ok: (c) => c[4] === 0 || c[4] === 2, fix: "Turn off write tools; add connectors one at a time." },
  { t: "Success has a baseline, a target and a quality guard", ok: (c) => c[5] === 0, fix: "Use letter time, error rate and weekly active seats." },
];

export function ReviewPlan() {
  const [choices] = useChoices();
  const { goTo } = useDeck();
  const done = choices.every((c) => c !== null);
  const score = choices.reduce<number>((a, c, i) => a + (c === null ? 0 : DECISIONS[i].opts[c].score), 0);
  return (
    <div>
      <Head title="Review the plan before the sponsor does" />
      <div className={p.buildRow}>
        <ul className={p.checks}>
          {CHECKS.map((ch) => {
            const ok = done && ch.ok(choices);
            return (
              <li key={ch.t} data-ok={ok || undefined}>
                <span className={p.checkIcon}>{ok ? <Icon name="check" size={14} stroke={2.6} /> : <Icon name="x" size={12} />}</span>
                <span>
                  <strong>{ch.t}</strong>
                  {!ok && <span className={p.fix}>{done ? ch.fix : "Finish the plan first."}</span>}
                </span>
              </li>
            );
          })}
          <li className={p.checkActions}>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => goTo("capstone/build")}>
              <Icon name="arrowLeft" /> Change answers
            </button>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => window.print()}>
              <Icon name="doc" /> Print the plan
            </button>
          </li>
        </ul>
        <PlanPage choices={choices} score={score} />
      </div>
      <TryIt
        items={[
          { label: "Critique our real plan", text: "Here is our Claude rollout plan: [paste]. Review it as a sceptical executive sponsor. What's missing, what will the regulator or auditor ask, and which number would you not believe? Be specific." },
        ]}
      />
    </div>
  );
}
