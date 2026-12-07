import { useState, type ReactNode } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Head, Prompt } from "../components/Kit";
import { Claude, MiniTable, Reply, Thread, You } from "../components/Chat";
import { Icon } from "../components/Icon";
import u from "./slides.module.css";
import k from "./Skills.module.css";

/* ---------------- shared: the vendor renewal check ---------------- */

const SKILL_NAME = "Vendor renewal check";
const SKILL_STEPS = [
  "List contracts that renew in the next 120 days, from the vendor list.",
  "For each, find the notice deadline and price-increase clause in the contract.",
  "Compare the service level with last quarter's delivery report.",
  "Recommend renew, renegotiate or exit, with one line of reasoning.",
];

function UsingSkill({ name }: { name: string }) {
  return (
    <span className={k.using}>
      <Icon name="sparkle" size={14} /> Using skill: {name}
    </span>
  );
}

const RESULT = (
  <MiniTable
    head={["Vendor", "Notice by", "Service level", "Recommendation"]}
    rows={[
      ["Brightline Logistics", "Nov 30 (§2.3)", "96.4% vs 98% target", "Renegotiate: claim credits"],
      ["Northgate Packaging", "Dec 15 (§9.1)", "On target", "Renew"],
      ["Clearview Cleaning", "⚑ Not found", "No report", "Check the contract"],
    ]}
    flag={[2]}
  />
);

/* ---------------- 4.1 What a Skill is ---------------- */

const SKILLS = [
  { name: "Weekly status report", desc: "Drafts the Monday operations report from the week's notes." },
  { name: SKILL_NAME, desc: "Checks contracts renewing soon: deadlines, prices, service levels." },
  { name: "Meeting actions", desc: "Turns meeting notes into owners, actions and due dates." },
];
const ASKS = [
  { q: "Which of our vendor contracts are up for renewal soon?", skill: SKILL_NAME },
  { q: "Here are this week's notes. Can you do the Monday report?", skill: "Weekly status report" },
  { q: "Who's doing what after today's planning meeting?", skill: "Meeting actions" },
];

export function WhatSkill() {
  const [ask, setAsk] = useState(0);
  const a = ASKS[ask];
  return (
    <div>
      <Head title="A Skill is a saved playbook" />
      <div className={k.compare}>
        <div className={k.side}>
          <span className={k.sideLabel}>A prompt</span>
          <p>You type it every time. The result depends on how well you remembered to phrase it today.</p>
        </div>
        <div className={k.side} data-on>
          <span className={k.sideLabel}>A Skill</span>
          <p>Steps, sources, output format and checks, written once. Anyone who has it gets the same method, every time.</p>
        </div>
      </div>
      <div className={u.split}>
        <Thread title="Ask in plain English">
          <You key={ask}>{a.q}</You>
          <Reply version={ask}>
            <UsingSkill name={a.skill} />
            <p className={k.small}>Following the playbook's steps…</p>
          </Reply>
        </Thread>
        <div className={u.stack}>
          <span className={u.detailKicker}>You don't name the Skill. Pick a question:</span>
          {ASKS.map((x, i) => (
            <button key={x.q} type="button" className={k.ask} aria-pressed={ask === i} onClick={() => setAsk(i)}>
              “{x.q}”
            </button>
          ))}
          <ul className={k.skillList}>
            {SKILLS.map((sk) => (
              <li key={sk.name} data-on={sk.name === a.skill || undefined}>
                <Icon name="sparkle" size={16} />
                <span>
                  <strong>{sk.name}</strong>
                  <span className={k.small}>{sk.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.2 When it's worth one ---------------- */

const CRITERIA = [
  "You've done this task three times or more.",
  "The steps are the same each time.",
  "Other people on your team do it too.",
  "The output has to look the same every time.",
  "A mistake is costly, so the checks must never be skipped.",
];

export function WorthIt() {
  const [on, setOn] = useState<boolean[]>([true, true, false, false, false]);
  const n = on.filter(Boolean).length;
  const verdict = n >= 3 ? "Make it a Skill." : n === 2 ? "Save the prompt in a Project for now." : "A good prompt is enough.";
  return (
    <div>
      <Head title="When is a task worth a Skill?" />
      <div className={u.split}>
        <ul className={k.criteria}>
          {CRITERIA.map((c, i) => (
            <li key={c}>
              <button type="button" className={k.crit} aria-pressed={on[i]} onClick={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}>
                <span className={k.box}>{on[i] && <Icon name="check" size={14} stroke={2.6} />}</span>
                {c}
              </button>
            </li>
          ))}
        </ul>
        <div className={u.detail} aria-live="polite">
          <span className={u.detailKicker}>{n} of 5 true for your task</span>
          <AnimatePresence mode="wait">
            <motion.h2 key={verdict} className={u.detailTitle} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              {verdict}
            </motion.h2>
          </AnimatePresence>
          <p>Three or more ticks: the time you spend writing the Skill comes back the first month, and everyone gets the same result.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.3 Turn the chat into a Skill ---------------- */

const CHAT_PROMPTS = [
  "From the vendor list, which contracts renew in the next 120 days?",
  "For each one, find the notice deadline and the price-increase clause in the contract.",
  "Compare their service levels with last quarter's delivery report.",
  "Now recommend renew, renegotiate or exit for each, in a table.",
];
const MAKE_PROMPT =
  "Turn what we just did into a Skill called “Vendor renewal check”. Include the four steps, the files it uses, the output table, and these rules: give the section for every date, and flag anything you can't find instead of guessing.";

export function MakeSkill() {
  const [made, setMade] = useState(false);
  return (
    <div>
      <Head title="Turn the chat that worked into a Skill" live />
      <div className={u.split}>
        <LayoutGroup>
          <div className={k.makeStage}>
            <AnimatePresence mode="popLayout">
              {!made ? (
                <motion.div key="chat" className={k.chatCol} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
                  <span className={u.detailKicker}>Last quarter's chat: four prompts that worked</span>
                  {CHAT_PROMPTS.map((p, i) => (
                    <motion.div key={p} layoutId={`step-${i}`} className={k.chatPrompt}>
                      <span className={k.num}>{i + 1}</span> {p}
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div key="skill" className={k.skillCard} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                  <div className={k.skillHead}>
                    <Icon name="sparkle" size={18} />
                    <span>{SKILL_NAME}</span>
                  </div>
                  <p className={k.small}>Use when someone asks which vendor contracts are renewing, or for a renewal check.</p>
                  <ol className={k.skillSteps}>
                    {SKILL_STEPS.map((s, i) => (
                      <motion.li key={s} layoutId={`step-${i}`}>
                        {s}
                      </motion.li>
                    ))}
                  </ol>
                  <p className={k.rules}>Output: one table. Every date with its section. Flag what's missing.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </LayoutGroup>
        <div className={u.stack}>
          <Prompt text={MAKE_PROMPT} label="Ask Claude, in the same chat" />
          <button type="button" className={u.btn} onClick={() => setMade((m) => !m)}>
            {made ? (
              <>
                <Icon name="refresh" /> Show the chat again
              </>
            ) : (
              <>
                <Icon name="sparkle" /> Make it a Skill
              </>
            )}
          </button>
          <div className={u.tip}>
            <Icon name="lock" /> Claude writes the Skill; you read it and save it. Your organization decides who can add Skills and who can use them.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.4 Anatomy of a good Skill ---------------- */

const ANATOMY: { id: string; label: string; lines: ReactNode; note: string }[] = [
  { id: "name", label: "Name", lines: <>name: vendor-renewal-check</>, note: "Short and obvious. People will see it when Claude uses the Skill." },
  {
    id: "desc",
    label: "When to use it",
    lines: <>description: Checks vendor contracts that renew in the next 120 days. Use when someone asks about renewals, notice dates or which contracts are up.</>,
    note: "The most important line. Claude reads it to decide when to use the Skill, so include the words people actually say.",
  },
  {
    id: "steps",
    label: "Steps",
    lines: (
      <>
        ## Steps
        {"\n"}1. List contracts renewing in 120 days (Vendor list 2027.xlsx).
        {"\n"}2. Find the notice deadline and price clause in each contract.
        {"\n"}3. Compare service levels with the delivery report.
        {"\n"}4. Recommend renew, renegotiate or exit.
      </>
    ),
    note: "Numbered, one action each, in the order you'd do them. Name the file each step uses.",
  },
  {
    id: "output",
    label: "Output",
    lines: (
      <>
        ## Output
        {"\n"}One table: vendor, notice by, service level, recommendation.
      </>
    ),
    note: "Describe the exact format, so the result looks the same whoever runs it.",
  },
  {
    id: "checks",
    label: "Checks",
    lines: (
      <>
        ## Rules
        {"\n"}- Give the contract section for every date.
        {"\n"}- If a date or clause is missing, write “Not found”. Never guess.
      </>
    ),
    note: "The checks you'd otherwise forget. Built in, they run every time.",
  },
  {
    id: "example",
    label: "Example",
    lines: (
      <>
        ## Example row
        {"\n"}Brightline | Nov 30 (§2.3) | 96.4% vs 98% | Renegotiate
      </>
    ),
    note: "One good example teaches the format faster than a paragraph of description.",
  },
];

export function SkillAnatomy() {
  const [id, setId] = useState("desc");
  const part = ANATOMY.find((a) => a.id === id)!;
  return (
    <div>
      <Head title="Anatomy of a good Skill" />
      <div className={u.split}>
        <div className={k.file} role="group" aria-label="A Skill file">
          <div className={k.fileBar}>
            <Icon name="doc" size={14} /> vendor-renewal-check / SKILL.md
          </div>
          <div className={k.fileBody}>
            {ANATOMY.map((a) => (
              <button key={a.id} type="button" className={k.block} aria-pressed={id === a.id} onClick={() => setId(a.id)}>
                <span className={k.blockTag}>{a.label}</span>
                <span className={k.code}>{a.lines}</span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={id} className={u.detail} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>{part.label}</span>
            <p className={k.note}>{part.note}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- 4.5 Run it, then check it ---------------- */

const FOLLOW: { id: string; check: string; you: string; claude: ReactNode }[] = [
  {
    id: "reason",
    check: "Reason",
    you: "Which clause sets Brightline's notice date? Quote it.",
    claude: (
      <p>
        §2.3: “Either party may prevent renewal by written notice at least ninety (90) days before the end of the Term.” The Term ends Feb 28 (§2.1), so notice is due by Nov 30.
      </p>
    ),
  },
  {
    id: "challenge",
    check: "Challenge",
    you: "Could an amendment have changed any of these dates?",
    claude: <p>I only had the original agreements. If there are amendments, attach them and I'll re-check; amendments often change terms.</p>,
  },
  {
    id: "review",
    check: "Review",
    you: "Write a two-line summary I can send my manager to confirm before I act.",
    claude: <p>Three contracts renew by mid-December. I recommend renegotiating Brightline (below its 98% service level) and renewing Northgate; Clearview's notice date needs a manual check.</p>,
  },
];

export function RunCheck() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <div>
      <Head title="Run it, then check it" />
      <div className={u.split}>
        <Thread title="Operations: weekly reporting and vendors">
          <You>Run the vendor renewal check.</You>
          <Claude>
            <UsingSkill name={SKILL_NAME} />
            {RESULT}
          </Claude>
          {done.map((id) => {
            const f = FOLLOW.find((x) => x.id === id)!;
            return (
              <div key={id} className={k.turn}>
                <You>{f.you}</You>
                <Reply version={id}>{f.claude}</Reply>
              </div>
            );
          })}
        </Thread>
        <div className={u.stack}>
          <span className={u.detailKicker}>A Skill's answer still gets checked</span>
          {FOLLOW.map((f) => (
            <button
              key={f.id}
              type="button"
              className={k.ask}
              aria-pressed={done.includes(f.id)}
              disabled={done.includes(f.id)}
              onClick={() => setDone((d) => [...d, f.id])}
            >
              <span className={k.checkTag}>{f.check}</span> “{f.you}”
            </button>
          ))}
          {done.length === FOLLOW.length && (
            <div className={u.tip}>
              <Icon name="check" /> Checked and summarized. The deadline goes in the calendar once your manager confirms.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 4.6 Prompt, Project or Skill? ---------------- */

type Kind = "Prompt" | "Project" | "Skill";
const SORT: { s: string; a: Kind; why: string }[] = [
  { s: "Make one email to a supplier sound friendlier.", a: "Prompt", why: "A one-off. Just ask." },
  { s: "Every weekly report uses the same template and past examples.", a: "Project", why: "Shared context and files for recurring work." },
  { s: "Five people run the same vendor check every quarter, and it has to be done the same way.", a: "Skill", why: "A repeatable method many people need to run identically." },
  { s: "A quick question about a PDF a colleague just sent you.", a: "Prompt", why: "One question, one file. No setup needed." },
  { s: "Months of work on the warehouse move: notes, plans and quotes.", a: "Project", why: "A home for an ongoing piece of work and its files." },
  { s: "The monthly invoice review: same steps, same table, same checks.", a: "Skill", why: "Fixed steps and checks that must never be skipped." },
];

export function Sort() {
  const [ans, setAns] = useState<Record<number, Kind>>({});
  const right = SORT.filter((x, i) => ans[i] === x.a).length;
  return (
    <div>
      <Head title="Prompt, Project or Skill?" />
      <div className={k.sort}>
        {SORT.map((x, i) => {
          const a = ans[i];
          return (
            <div key={x.s} className={k.sortCard}>
              <p className={k.sortQ}>{x.s}</p>
              <div className={u.chips}>
                {(["Prompt", "Project", "Skill"] as Kind[]).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    className={u.chip}
                    aria-pressed={a === kind}
                    data-result={a === kind ? (kind === x.a ? "ok" : "bad") : undefined}
                    onClick={() => setAns((o) => ({ ...o, [i]: kind }))}
                  >
                    {kind}
                  </button>
                ))}
              </div>
              <p className={u.feedback} aria-live="polite">
                {a && (a === x.a ? <span className={u.ok}>Yes. </span> : <span className={u.bad}>Not quite. </span>)}
                {a === x.a && x.why}
              </p>
            </div>
          );
        })}
      </div>
      <p className={k.score}>
        {right} of {SORT.length} · They stack: you can run a Skill inside a Project.
      </p>
    </div>
  );
}
