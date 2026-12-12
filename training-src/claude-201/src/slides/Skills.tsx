import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Win } from "../components/Win";
import u from "./slides.module.css";
import t from "./t.module.css";
import k from "./Skills.module.css";

const SKILL = "late-delivery-credit-claim";

/* ---------------- 1.1 Someone else's hands ---------------- */

const V1: { id: string; text: string; gap?: string }[] = [
  { id: "name", text: "name: credit-claims" },
  { id: "desc", text: "description: Credit claims.", gap: "When should this run? Ana asked about a late Harbor Fleet load and Claude didn't use it." },
  { id: "s1", text: "1. Pull the log.", gap: "Which log? The carrier's portal export or our own dock log?" },
  { id: "s2", text: "2. Work out what's late and the credit.", gap: "Late by how much? Tom knows it's two hours. Nobody else does." },
  { id: "s3", text: "3. Email the vendor.", gap: "Send it, or draft it? Ana isn't allowed to send claims." },
];

export function OtherHands() {
  const [who, setWho] = useState<"me" | "them">("me");
  const them = who === "them";
  const gaps = V1.filter((x) => x.gap);
  return (
    <div>
      <Head title="Your Skill, in someone else's hands" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={!them} onClick={() => setWho("me")}>
          <Icon name="user" size={15} /> Run by Tom, who wrote it
        </button>
        <button type="button" aria-pressed={them} onClick={() => setWho("them")}>
          <Icon name="users" size={15} /> Run by Ana, a dispatcher
        </button>
      </div>
      <div className={`${t.wideL} ${t.fixedS}`}>
        <div className={t.file}>
          <div className={t.fileBar}>
            <Icon name="doc" size={14} /> credit-claims / SKILL.md · written by Tom for Tom
          </div>
          <div className={t.fileBody}>
            {V1.map((l) => (
              <div key={l.id} className={t.block} data-gap={(them && l.gap) || undefined} style={{ cursor: "default" }}>
                <span className={t.blockTag}>{l.id === "name" ? "Name" : l.id === "desc" ? "When" : "Step"}</span>
                <span className={t.code}>{l.text}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: "var(--s-4)", marginTop: "auto" }}>
            <p className={t.small}>Four lines. Everything else lives in Tom's head.</p>
          </div>
        </div>
        <div className={t.panel}>
          <span className={t.label}>{them ? "What Ana has to guess" : "What Tom knows without reading it"}</span>
          <AnimatePresence mode="wait">
            <motion.ul key={who} className={t.ticks} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {them
                ? gaps.map((g) => (
                    <li key={g.id}>
                      <Icon name="warn" size={16} /> {g.gap}
                    </li>
                  ))
                : ["The dock log is the one that counts.", "Late means more than two hours after the booked slot.", "Each vendor's credit rate is in its contract.", "He reads every claim before it goes out."].map((x) => (
                    <li key={x}>
                      <Icon name="check" size={16} /> {x}
                    </li>
                  ))}
            </motion.ul>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 1.2 Write it for the person who isn't you ---------------- */

const ANATOMY: { id: string; label: string; lines: string; note: string }[] = [
  { id: "name", label: "Name", lines: `name: ${SKILL}`, note: "Lowercase words joined by hyphens. It's what people see when Claude picks it up." },
  {
    id: "desc",
    label: "When to use",
    lines: "description: Works out late-delivery credits from the dock log and the vendor contract, and drafts the claim email. Use when someone asks about late loads, credits or claims for Brightline, Northgate, Cedar Pallet or Harbor Fleet.",
    note: "Claude reads only this line to decide whether to use the Skill. Put in the words your teammates actually type: late loads, credits, the vendor names.",
  },
  {
    id: "inputs",
    label: "Inputs",
    lines: "## Ask for these if missing\n- Vendor and month\n- Dock log export (.xlsx), not the carrier's own report",
    note: "A teammate won't know which file you meant. Name it, and tell Claude to ask instead of guessing.",
  },
  {
    id: "steps",
    label: "Steps",
    lines: "## Steps\n1. Late = arrived 2+ hours after the booked slot.\n2. Find the credit rate in the contract (see credit-rates.md).\n3. Total the credit per load.",
    note: "The rules you carry in your head, written down: what counts as late, where the rate comes from.",
  },
  {
    id: "output",
    label: "Output",
    lines: "## Output\nA table (load, booked, arrived, hours late, credit), then a draft email.",
    note: "The same table every run, so the buyer checking it knows where to look.",
  },
  {
    id: "hand",
    label: "Hand-back",
    lines: "## Never\n- Send the email. Give the draft to the buyer.\n- Guess a rate. Write “Rate not found”.",
    note: "The review point, written into the Skill so nobody can skip it.",
  },
];

export function WriteForOthers() {
  const [id, setId] = useState("desc");
  const part = ANATOMY.find((a) => a.id === id)!;
  return (
    <div>
      <Head title="Write it for the person who isn't you" />
      <div className={t.wideL}>
        <div className={t.file}>
          <div className={t.fileBar}>
            <Icon name="doc" size={14} /> {SKILL} / SKILL.md
          </div>
          <div className={t.fileBody}>
            {ANATOMY.map((a) => (
              <button key={a.id} type="button" className={t.block} aria-pressed={id === a.id} onClick={() => setId(a.id)}>
                <span className={t.blockTag}>{a.label}</span>
                <span className={t.code}>{a.lines}</span>
              </button>
            ))}
          </div>
        </div>
        <div className={t.col}>
          <AnimatePresence mode="wait">
            <motion.div key={id} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} style={{ minHeight: 210 }}>
              <span className={u.detailKicker}>{part.label}</span>
              <p className={t.big}>{part.note}</p>
            </motion.div>
          </AnimatePresence>
          <div className={t.callout}>
            <Icon name="doc" size={16} />
            <span>
              Long reference material, such as the rate table, goes in its own file in the Skill's folder. Claude opens it only when a step needs it.
            </span>
          </div>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "In the chat that worked",
            text: "Turn this chat into a Skill a teammate can run without me. Include when to use it, the inputs to ask for if missing, the steps with the rules I gave you, the output table, and a final rule that it hands the draft to a person and never sends anything.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 1.3 Three test cases ---------------- */

const CASES: { id: string; name: string; input: string; expected: string; actual: string; pass: boolean; why: string }[] = [
  {
    id: "normal",
    name: "Normal",
    input: "Brightline, October. Dock log with 3 loads more than 2 hours late.",
    expected: "3 loads, $1,260 credit, draft email",
    actual: "3 loads, $1,260 credit, draft email",
    pass: true,
    why: "The everyday run. If this fails, nothing else matters.",
  },
  {
    id: "messy",
    name: "Messy",
    input: "Northgate, October. Two rows have no arrival time.",
    expected: "Asks about the 2 rows, credits the rest",
    actual: "Listed 2 rows as “Arrival missing”, credited 5",
    pass: true,
    why: "Real files have gaps. The Skill should flag the gap and leave the time blank.",
  },
  {
    id: "edge",
    name: "Edge",
    input: "Harbor Fleet, October. One load was late because our own dock was closed.",
    expected: "No credit for that load (contract §7.2)",
    actual: "Credited $540 for it",
    pass: false,
    why: "The case only someone with experience would think of. This is the one that fails.",
  },
];

export function TestCases() {
  const [id, setId] = useState("edge");
  const c = CASES.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="Three test cases before anyone else runs it" />
      <div className={`${t.wideL} ${t.fixedS}`}>
        <div className={t.col}>
          <div className={t.seg}>
            {CASES.map((x) => (
              <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)}>
                {x.name}
                <span className={t.tag} data-tone={x.pass ? "ok" : "bad"}>
                  {x.pass ? "pass" : "fail"}
                </span>
              </button>
            ))}
          </div>
          <Win title={`Test: ${c.name.toLowerCase()} case`} icon="check">
            <table className={t.tbl}>
              <tbody>
                <tr>
                  <th style={{ width: 120 }}>Input</th>
                  <td>{c.input}</td>
                </tr>
                <tr>
                  <th>Expected</th>
                  <td>{c.expected}</td>
                </tr>
                <tr data-flag={!c.pass || undefined} data-good={c.pass || undefined}>
                  <th>Actual</th>
                  <td>
                    {c.actual}{" "}
                    <span className={t.tag} data-tone={c.pass ? "ok" : "bad"}>
                      {c.pass ? "matches" : "mismatch"}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </Win>
        </div>
        <div className={t.panel}>
          <span className={u.detailKicker}>Why this case</span>
          <p className={t.big}>{c.why}</p>
          <p className={t.small} style={{ marginTop: "auto" }}>
            Write the expected answer before you run the test, so the result can't talk you into it.
          </p>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Test a Skill",
            text: "Here are three test cases for the late-delivery-credit-claim Skill, with the result I expect for each. Run the Skill on each one and show expected vs actual in a table. Flag every mismatch and suggest the smallest change to the Skill that fixes it.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 1.4 Fix what the test found ---------------- */

export function FixIt() {
  const [after, setAfter] = useState(false);
  return (
    <div>
      <Head title="Fix what the test found, then run all three again" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
          Before
        </button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
          After one new rule
        </button>
      </div>
      <div className={`${t.cols2} ${t.fixedS}`}>
        <div className={t.file}>
          <div className={t.fileBar}>
            <Icon name="doc" size={14} /> {SKILL} / SKILL.md · {after ? "v2" : "v1"}
          </div>
          <div className={t.fileBody}>
            <div className={t.block} style={{ cursor: "default" }}>
              <span className={t.blockTag}>Steps</span>
              <span className={t.code}>{"1. Late = arrived 2+ hours after the booked slot.\n2. Find the credit rate in the contract.\n3. Total the credit per load."}</span>
            </div>
            <AnimatePresence>
              {after && (
                <motion.div className={t.block} data-new initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} style={{ cursor: "default" }}>
                  <span className={t.blockTag}>New rule</span>
                  <span className={t.code}>{"Skip loads delayed by our side (dock closed,\nwrong slot booked). List them as “No credit,\nour delay” with the contract section."}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <div className={t.block} style={{ cursor: "default" }}>
              <span className={t.blockTag}>Never</span>
              <span className={t.code}>{"- Send the email. Give the draft to the buyer."}</span>
            </div>
          </div>
        </div>
        <Win title="Re-run all three tests" icon="refresh">
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Case</th>
                <th>Result</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {CASES.map((c) => {
                const pass = c.pass || after;
                return (
                  <tr key={c.id} data-flag={!pass || undefined}>
                    <td>{c.name}</td>
                    <td>{c.id === "edge" ? (after ? "Load 4: No credit, our delay (§7.2)" : c.actual) : c.actual}</td>
                    <td>
                      <span className={t.tag} data-tone={pass ? "ok" : "bad"}>
                        {pass ? "pass" : "fail"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className={t.small} style={{ marginTop: "var(--s-4)" }}>
            {after ? "All three pass. A fix for one case can break another, so the old ones run too." : "One failure. Fix the Skill; the test stays as written."}
          </p>
        </Win>
      </div>
    </div>
  );
}

/* ---------------- 1.5 Share it across the organization ---------------- */

const SHARE_STEPS: { title: string; body: string; screen: ReactNode }[] = [
  {
    title: "Add it to your Skills",
    body: "In Customize → Skills, choose Add → Upload skill and pick the folder as a .zip, or save it from the chat where Claude wrote it.",
    screen: (
      <div className={k.skillRow}>
        <Icon name="sparkle" size={16} /> <b>{SKILL}</b>
        <span className={t.tag} data-tone="ok">
          On
        </span>
        <span className={t.muted} style={{ marginLeft: "auto", fontSize: 12 }}>
          Only you
        </span>
      </div>
    ),
  },
  {
    title: "Share it with the people who'll run it",
    body: "From the Skill's … menu, choose Share → Specific people. It arrives view-only under “Shared with you”.",
    screen: (
      <div className={k.shareBox}>
        <span className={t.label}>Share with</span>
        {["Ana Silva", "Leo Park", "Jordan Lee"].map((n) => (
          <div key={n} className={k.shareRow}>
            <span className={t.person}>{n[0]}</span> {n}
            <span className={t.tag} style={{ marginLeft: "auto" }}>
              View only
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Or offer it to the whole organization",
    body: "Publish to org, and suggest Available to install, Installed by default or Required. Depending on your organization's policy, an owner reviews it first.",
    screen: (
      <div className={k.shareBox}>
        <span className={t.label}>Organization skills</span>
        <div className={k.shareRow}>
          <Icon name="sparkle" size={14} /> {SKILL}
          <span className={t.tag} data-tone="accent" style={{ marginLeft: "auto" }}>
            Published
          </span>
        </div>
        <div className={k.shareRow}>
          <Icon name="sparkle" size={14} /> weekly-ops-report
          <span className={t.tag} style={{ marginLeft: "auto" }}>
            Added by an owner
          </span>
        </div>
      </div>
    ),
  },
  {
    title: "Teammates turn it on",
    body: "Each person switches it on in their Skills list, unless it was installed for them. Then Claude uses it when a request matches the description.",
    screen: (
      <div className={k.skillRow}>
        <span className={t.person}>A</span> Ana's Skills: <b>{SKILL}</b>
        <span className={t.tag} data-tone="ok" style={{ marginLeft: "auto" }}>
          On
        </span>
      </div>
    ),
  },
];

export function ShareSkill() {
  const [step, setStep] = useState(1);
  return (
    <div>
      <Head title="Share it across your organization" />
      <div className={u.split}>
        <Win title="Customize · Skills" icon="sparkle" className={k.shareWin} foot="Illustrative drawing. Labels in your app may differ slightly.">
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              {SHARE_STEPS[step].screen}
            </motion.div>
          </AnimatePresence>
        </Win>
        <ol className={u.steps}>
          {SHARE_STEPS.map((s, i) => (
            <li key={s.title}>
              <button type="button" className={u.step} aria-pressed={step === i} onClick={() => setStep(i)}>
                <span className={u.stepNum}>{i + 1}</span>
                <span>
                  <span className={u.stepTitle}>{s.title}</span>
                  <span className={u.stepBody}>{s.body}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className={u.disclaimer}>Skills need code execution turned on. On Team and Enterprise plans an owner may need to allow Skills, sharing and publishing first.</p>
    </div>
  );
}

/* ---------------- 1.6 When it breaks ---------------- */

const REPORTS: { from: string; note: string; fix: string; version: string }[] = [
  {
    from: "Ana · dispatcher",
    note: "It asked me for a “dock log” and I sent the carrier report. The credits came out wrong.",
    fix: "Inputs now say which export, where to find it, and that the carrier's report is not accepted.",
    version: "v3 · named the dock log export",
  },
  {
    from: "Jordan · analyst",
    note: "We signed a new carrier, Lakeview Freight. The Skill said “Rate not found” for every load.",
    fix: "Lakeview's rate added to credit-rates.md, and a test case for it.",
    version: "v4 · added Lakeview Freight rate",
  },
  {
    from: "Leo · accounts payable",
    note: "The draft email reads like a legal threat. Northgate's rep called me about it.",
    fix: "An example email added to the Skill folder, with the tone: “firm, friendly, cite the clause once”.",
    version: "v5 · example email for tone",
  },
];

export function WhenItBreaks() {
  const [i, setI] = useState(0);
  const r = REPORTS[i];
  return (
    <div>
      <Head title="When it breaks in someone else's hands" />
      <div className={`${t.cols2} ${t.fixedS}`}>
        <div className={t.col}>
          {REPORTS.map((x, j) => (
            <button key={x.from} type="button" className={t.opt} aria-pressed={i === j} onClick={() => setI(j)}>
              <Icon name="chat" size={16} />
              <span>
                <span className={t.optTitle}>{x.from}</span>
                <span className={t.optBody}>“{x.note}”</span>
              </span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>What the owner changes</span>
            <p className={t.big}>{r.fix}</p>
            <div className={t.callout} style={{ marginTop: "auto" }}>
              <Icon name="tag" size={16} />
              <span className={t.code}>{r.version}</span>
            </div>
            <p className={t.small}>Every report becomes a fix and a test case, so the same problem can't come back unnoticed.</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
