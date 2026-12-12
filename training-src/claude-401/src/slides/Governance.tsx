import { useState } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Detail, Pill, StepList, type Tone } from "../components/Widgets";
import u from "./slides.module.css";
import g from "./Governance.module.css";

/* ---------------- 3.1 Acceptable use policy ---------------- */

const CLAUSES = [
  { t: "Use the company account", b: "Work goes in the Lakeshore Claude organization, never a personal account.", why: "Company accounts have the data terms, retention settings and audit trail. Personal accounts have none of them." },
  { t: "Check the data class first", b: "Public and Internal: yes. Confidential: in approved Projects and connectors only. Restricted: never.", why: "One rule people can apply in a second. The classes are on the next slide." },
  { t: "You own what you send", b: "Read it, check facts and numbers, and stand behind it as your work.", why: "Claude drafts. The person who sends it is accountable, exactly as with a draft from a colleague." },
  { t: "Some decisions stay human", b: "Hiring, credit, discipline and legal advice: Claude may help prepare, a person decides.", why: "These decisions carry legal duties. Naming them removes the guesswork." },
  { t: "Say when it matters", b: "Tell customers or regulators when Claude wrote something they will rely on, where law or contract requires it.", why: "Disclosure rules differ by market. Legal keeps the list of where it's required." },
  { t: "Only approved connectors", b: "Use connectors IT has approved. Ask your champion for new ones.", why: "Every connector widens what Claude can read and do. Section 5 covers the review." },
  { t: "Report problems", b: "Wrong output that reached a customer, data in the wrong place, anything odd: tell #ai-help the same day.", why: "Fast, blame-free reporting is how you find gaps before they become incidents." },
];

export function Policy() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="An acceptable use policy that fits on one page" />
      <div className={g.policyRow}>
        <div className={g.page} role="group" aria-label="Drawing of a one-page policy">
          <div className={g.pageHead}>
            <strong>Using Claude at Lakeshore</strong>
            <span>v1.2 · owner: Tom Okafor · review every 6 months</span>
          </div>
          <ol className={g.clauses}>
            {CLAUSES.map((cl, j) => (
              <li key={cl.t}>
                <button type="button" className={g.clause} aria-pressed={i === j} onClick={() => setI(j)}>
                  <span className={g.clauseNum}>{j + 1}</span>
                  <span>
                    <strong>{cl.t}.</strong> {cl.b}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <Detail id={i} kicker="Why it's there" title={CLAUSES[i].t} height={300}>
          <p>{CLAUSES[i].why}</p>
          <div className={u.tip}>
            <Icon name="doc" /> Link to the long version for legal detail. People read the one-pager.
          </div>
        </Detail>
      </div>
      <TryIt
        items={[
          { label: "Draft the one-pager", text: "Draft a one-page acceptable use policy for Claude at a [size, industry] company. Seven short rules, plain words, each with one example. Then list what you assumed about our data classes and laws so legal can check it." },
        ]}
      />
    </div>
  );
}

/* ---------------- 3.2 Data classes ---------------- */

type Cls = "public" | "internal" | "confidential" | "restricted";
const CLASSES: { id: Cls; label: string; rule: string; tone: Tone }[] = [
  { id: "public", label: "Public", rule: "Any approved Claude use", tone: "ok" },
  { id: "internal", label: "Internal", rule: "Any approved Claude use", tone: "ok" },
  { id: "confidential", label: "Confidential", rule: "Approved Projects and connectors only", tone: "warn" },
  { id: "restricted", label: "Restricted", rule: "Not in Claude unless security approves a specific use", tone: "bad" },
];
const ITEMS: { name: string; cls: Cls }[] = [
  { name: "Published price list", cls: "public" },
  { name: "Warehouse shift rota", cls: "internal" },
  { name: "Supplier contract", cls: "confidential" },
  { name: "Customer order history", cls: "confidential" },
  { name: "Employee sick-leave notes", cls: "restricted" },
  { name: "Payment card numbers", cls: "restricted" },
  { name: "Internal training slides", cls: "internal" },
  { name: "Unannounced acquisition plan", cls: "restricted" },
];

export function DataClasses() {
  const [answers, setAnswers] = useState<(Cls | null)[]>(ITEMS.map(() => null));
  const [cur, setCur] = useState(0);
  const right = answers.filter((a, i) => a === ITEMS[i].cls).length;
  const done = answers.filter(Boolean).length;
  const choose = (cls: Cls) => {
    setAnswers((a) => a.map((v, i) => (i === cur ? cls : v)));
    setCur((c) => Math.min(ITEMS.length - 1, c + 1));
  };
  return (
    <div>
      <Head title="Data classes decide what goes in" />
      <div className={g.classes}>
        {CLASSES.map((cl) => (
          <button key={cl.id} type="button" className={g.cls} data-tone={cl.tone} onClick={() => choose(cl.id)}>
            <span className={g.clsLabel}>{cl.label}</span>
            <span className={g.clsRule}>{cl.rule}</span>
            <span className={g.bin}>
              {ITEMS.map((it, i) =>
                answers[i] === cl.id ? (
                  <motion.span key={it.name} layoutId={it.name} className={g.item} data-wrong={it.cls !== cl.id || undefined}>
                    {it.name}
                  </motion.span>
                ) : null,
              )}
            </span>
          </button>
        ))}
      </div>
      <div className={g.queue}>
        <span className={u.detailKicker}>Click an item, then a class above</span>
        <div className={g.queueItems}>
          {ITEMS.map((it, i) =>
            answers[i] ? null : (
              <motion.button key={it.name} layoutId={it.name} type="button" className={g.item} aria-pressed={cur === i} onClick={() => setCur(i)}>
                {it.name}
              </motion.button>
            ),
          )}
          {done === ITEMS.length && (
            <span className={g.score}>
              <Pill tone={right === ITEMS.length ? "ok" : "warn"}>
                {right} of {ITEMS.length} match Lakeshore's classes
              </Pill>
              <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => (setAnswers(ITEMS.map(() => null)), setCur(0))}>
                <Icon name="refresh" /> Again
              </button>
            </span>
          )}
        </div>
      </div>
      <p className={u.disclaimer}>Use your organization's existing data classes. If it has none, four is enough to start. Struck-through items landed in a different class from Lakeshore's.</p>
    </div>
  );
}

/* ---------------- 3.3 Human review ---------------- */

const TIERS = [
  { title: "Self-check", body: "Only you see it, or it's easy to undo.", ex: "Summarizing your own meeting notes, drafting an internal email.", rule: "The author reads it before using it." },
  { title: "Second reader", body: "It goes to customers or many staff.", ex: "Customer replies, a staff announcement, a product sheet.", rule: "A trained person reads every output, or a sample the pilot charter sets." },
  { title: "Expert sign-off", body: "Money, contracts, safety or regulators.", ex: "A contract clause summary for a renewal, a safety procedure, a filing.", rule: "A named specialist approves it, and the check is recorded." },
  { title: "Person decides", body: "A legal or ethical duty sits with a person.", ex: "Hiring, credit approval, discipline, medical or legal advice.", rule: "Claude may gather facts. A person makes and documents the decision." },
];

export function Review() {
  const [i, setI] = useState(1);
  return (
    <div>
      <Head title="Match the human check to the risk" />
      <div className={g.tierBar} role="group" aria-label="Risk tiers">
        {TIERS.map((t, j) => (
          <button key={t.title} type="button" className={g.tier} aria-pressed={i === j} onClick={() => setI(j)} style={{ "--lvl": j } as React.CSSProperties}>
            <span className={g.tierNum}>Tier {j + 1}</span>
            <span className={g.tierTitle}>{t.title}</span>
            <span className={g.tierBody}>{t.body}</span>
          </button>
        ))}
      </div>
      <div className={g.tierDetail}>
        <Detail id={`ex${i}`} kicker="Examples" height={150}>
          <p className={g.big}>{TIERS[i].ex}</p>
        </Detail>
        <Detail id={`r${i}`} kicker="The rule" height={150}>
          <p className={g.big}>{TIERS[i].rule}</p>
        </Detail>
      </div>
      <TryIt
        items={[
          { label: "Tier our use cases", text: "Put each of these Claude use cases into one of four review tiers: self-check, second reader, expert sign-off, person decides. Give a one-line reason each: [paste list]" },
        ]}
      />
    </div>
  );
}

/* ---------------- 3.4 Who approves what ---------------- */

const ROLES = ["Sponsor", "IT admin", "Security & legal", "Champion", "Team manager"];
const DECISIONS: { d: string; who: string[]; note: string }[] = [
  { d: "A new use case enters a pilot", who: ["C", "I", "C", "R", "A"], note: "The manager owns it, the champion runs it. Security checks the data class at the scoring stage." },
  { d: "A new connector is turned on", who: ["I", "R", "A", "C", "C"], note: "Security approves after the review in section 5. IT configures it with the narrowest access." },
  { d: "A feature is turned on for everyone", who: ["A", "R", "C", "C", "I"], note: "The sponsor decides the timing. IT flips the setting once training is ready." },
  { d: "The acceptable use policy changes", who: ["A", "C", "R", "C", "I"], note: "Legal writes it. Champions say whether people will understand it." },
  { d: "Something goes wrong", who: ["I", "R", "A", "C", "C"], note: "Security runs the incident playbook. IT pulls the audit log." },
];
const KEY: Record<string, string> = { R: "Does it", A: "Decides", C: "Consulted", I: "Informed" };

export function Approvals() {
  const [i, setI] = useState(1);
  const dec = DECISIONS[i];
  return (
    <div>
      <Head title="Decide who approves what, before you need it" />
      <div className={u.split}>
        <StepList items={DECISIONS.map((x) => ({ title: x.d }))} active={i} onSelect={setI} compact />
        <div className={g.raci}>
          {ROLES.map((r, j) => (
            <div key={r} className={g.raciRow} data-l={dec.who[j]}>
              <span>{r}</span>
              <motion.span key={`${i}${j}`} className={g.raciTag} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                {KEY[dec.who[j]]}
              </motion.span>
            </div>
          ))}
          <p className={g.raciNote}>{dec.note}</p>
        </div>
      </div>
      <p className={u.disclaimer}>One person decides each item. Write the table into the policy so nobody has to ask during an incident.</p>
    </div>
  );
}
