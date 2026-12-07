import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, renderParts } from "../components/Kit";
import { Claude, MiniTable, Reply, Thread, You } from "../components/Chat";
import { Icon, type IconName } from "../components/Icon";
import u from "./slides.module.css";
import j from "./Projects.module.css";

const NAME = "Operations: weekly reporting and vendors";
const DESC = "Monday status report for leadership, plus vendor contract questions.";
const INSTRUCTIONS =
  "Act as an operations analyst at Lakeshore Supply Co. The weekly status report goes to the leadership team every Monday. Follow the template and match the tone of past reports. Keep reports to one page. Say which file each number comes from and flag anything missing.";
const FILES: { name: string; kind: string }[] = [
  { name: "Weekly status template.docx", kind: "Template" },
  { name: "Status reports, last 4 weeks.pdf", kind: "Examples" },
  { name: "Vendor list 2027.xlsx", kind: "Reference" },
  { name: "Brightline service agreement.pdf", kind: "Contract" },
];
const CHATS = ["Status report: week of Mar 3", "Brightline: late-delivery credits", "Email to DC managers about dock hours", "Status report: week of Mar 10", "Compare two forklift quotes"];

/* ---------------- 3.1 What a Project holds ---------------- */

const HOLDS: { id: string; icon: IconName; title: string; body: string; tip: string }[] = [
  {
    id: "instr",
    icon: "sliders",
    title: "Instructions",
    body: "A paragraph Claude reads at the start of every chat in this Project: the role to play, the audience, the format, the rules.",
    tip: "Your Settings instructions apply everywhere. Project instructions apply only inside this Project.",
  },
  {
    id: "files",
    icon: "doc",
    title: "Files",
    body: "Templates, examples, policies and reference sheets. Upload them once and every chat can use them. No more re-attaching.",
    tip: "Add a past example of good work. Claude copies its structure and tone.",
  },
  {
    id: "chats",
    icon: "chat",
    title: "Chats",
    body: "Every conversation you start inside the Project. Each one begins with the same instructions and files, so you can keep each chat to one topic.",
    tip: "One Project, many short chats: one per report, question or draft.",
  },
];

export function Holds() {
  const [id, setId] = useState("instr");
  const h = HOLDS.find((x) => x.id === id)!;
  return (
    <div>
      <Head
        kicker="Prompts in a Project"
        title="A Project is a home for work you repeat"
        lede="Three things live inside it. Click each one."
      />
      <div className={u.split}>
        <div className={j.box} role="group" aria-label="Drawing of a Project">
          <div className={j.boxHead}>
            <Icon name="projects" size={18} />
            <span className={j.boxName}>{NAME}</span>
          </div>
          <div className={j.boxGrid}>
            <Zone id="instr" on={id} set={setId} title="Instructions">
              <p className={j.instrSnip}>{INSTRUCTIONS}</p>
            </Zone>
            <Zone id="files" on={id} set={setId} title="Files">
              <ul className={j.fileList}>
                {FILES.map((f) => (
                  <li key={f.name}>
                    <Icon name="doc" size={14} /> {f.name}
                  </li>
                ))}
              </ul>
            </Zone>
            <Zone id="chats" on={id} set={setId} title="Chats" wide>
              <ul className={j.chatList}>
                {CHATS.map((c, i) => (
                  <motion.li key={c} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.06 }}>
                    <Icon name="chat" size={14} /> {c}
                    <span className={j.inherits}>instructions + files</span>
                  </motion.li>
                ))}
              </ul>
            </Zone>
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={id} className={u.detail} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>Inside the Project</span>
            <h2 className={u.detailTitle}>{h.title}</h2>
            <p>{h.body}</p>
            <div className={u.tip}>
              <Icon name="sparkle" /> {h.tip}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Zone({ id, on, set, title, wide, children }: { id: string; on: string; set: (id: string) => void; title: string; wide?: boolean; children: ReactNode }) {
  return (
    <button type="button" className={j.zone} data-wide={wide || undefined} aria-pressed={on === id} onClick={() => set(id)}>
      <span className={j.zoneTitle}>{title}</span>
      {children}
    </button>
  );
}

/* ---------------- 3.2 Build one, step by step ---------------- */

const STEPS: { title: string; body: string; prompt?: string }[] = [
  { title: "Create it", body: "Sidebar → Projects → New project. Name it after the work, not a date, and add one line on what it's for." },
  { title: "Add instructions", body: "Who Claude should be, who reads the output, the format and the rules. Write it once here instead of in every prompt.", prompt: INSTRUCTIONS },
  { title: "Add files", body: "Upload the template, a few good past examples and the reference sheets you check against." },
  { title: "Chat inside it", body: "Start each new chat from the Project page. The prompt can now be short, because the Project carries the context." },
];

export function Build() {
  const [step, setStep] = useState(0);
  return (
    <div>
      <Head kicker="Prompts in a Project" title="Build one in four steps" lede="Step through the drawing. Each step fills in more of the Project." live />
      <div className={u.split}>
        <div className={j.page} role="group" aria-label="Drawing of the Project page">
          <div className={j.pageMain}>
            <span className={j.crumb}>
              <Icon name="projects" size={14} /> Projects /
            </span>
            <h3 className={j.pageTitle} data-hl={step === 0 || undefined}>
              {NAME}
            </h3>
            <p className={j.pageDesc}>{DESC}</p>
            <div className={j.composer} data-hl={step === 3 || undefined}>
              {step >= 3 ? <span>Draft this week's status report from the notes below.</span> : <span className={j.dim}>Start a chat in this project…</span>}
            </div>
            {step >= 3 && (
              <ul className={j.pageChats}>
                {CHATS.slice(0, 3).map((c) => (
                  <li key={c}>
                    <Icon name="chat" size={14} /> {c}
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className={j.pageSide}>
            <div className={j.panel} data-hl={step === 1 || undefined} data-empty={step < 1 || undefined}>
              <div className={j.panelHead}>
                Instructions <Icon name="plus" size={14} />
              </div>
              <AnimatePresence>
                {step >= 1 && (
                  <motion.p className={j.panelText} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}>
                    {INSTRUCTIONS}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div className={j.panel} data-hl={step === 2 || undefined} data-empty={step < 2 || undefined}>
              <div className={j.panelHead}>
                Files <Icon name="plus" size={14} />
              </div>
              {step >= 2 && (
                <ul className={j.fileList}>
                  {FILES.map((f, i) => (
                    <motion.li key={f.name} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                      <Icon name="doc" size={14} /> {f.name}
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
        <div className={u.stack}>
          <ol className={u.steps}>
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <button type="button" className={u.step} aria-pressed={step === i} onClick={() => setStep(i)}>
                  <span className={u.stepNum}>{i + 1}</span>
                  <span>
                    <span className={u.stepTitle}>{s.title}</span>
                    {step === i && <span className={u.stepBody}>{s.body}</span>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          {STEPS[step].prompt && <Prompt text={STEPS[step].prompt!} label="Sample instructions" compact />}
          {step < 3 && (
            <button type="button" className={u.btn} onClick={() => setStep(step + 1)}>
              Next step <Icon name="arrowRight" />
            </button>
          )}
        </div>
      </div>
      <p className={u.disclaimer}>A drawing. The Project page in your version of Claude may be laid out differently.</p>
    </div>
  );
}

/* ---------------- 3.3 Same task, in and out of a Project ---------------- */

const LONG =
  "[[ctx:I'm an operations analyst at Lakeshore Supply. This report goes to the leadership team every Monday.]] [[task:Draft this week's status report from the notes below.]] [[src:Follow the attached template and match the tone of the attached past reports.]] [[out:One page, using the template's headings.]] [[chk:Say which file each number comes from and flag anything missing.]]\n\n(notes pasted here)";
const SHORT = "[[task:Draft this week's status report from the notes below.]]\n\n(notes pasted here)";

export function InOut() {
  const [inProject, setIn] = useState(true);
  return (
    <div>
      <Head
        kicker="Prompts in a Project"
        title="Same task, a much shorter prompt"
        lede="The weekly status report, asked for twice. Inside the Project, the instructions and files supply four of the five parts."
      />
      <div className={j.toggle} role="group" aria-label="Where you ask">
        <button type="button" aria-pressed={!inProject} onClick={() => setIn(false)}>
          In a plain chat
        </button>
        <button type="button" aria-pressed={inProject} onClick={() => setIn(true)}>
          In the Project
        </button>
      </div>
      <div className={u.split}>
        <Thread title={inProject ? NAME : "New chat"}>
          <You file={inProject ? undefined : "Template.docx + 4 past reports.pdf"} key={String(inProject)}>
            {renderParts(inProject ? SHORT : LONG)}
          </You>
          <Reply version={String(inProject)}>
            <p>
              <strong>Operations status, week of March 10</strong>
            </p>
            <MiniTable
              head={["Area", "Status", "Source"]}
              rows={[
                ["On-time deliveries", "96.4% (target 98%)", "Notes, line 3"],
                ["Dock hours change", "Starts Monday at both DCs", "Notes, line 7"],
                ["Brightline credits", "⚑ Amount not in the notes", "—"],
              ]}
              flag={[2]}
            />
          </Reply>
        </Thread>
        <div className={u.stack}>
          <div className={u.detail}>
            <span className={u.detailKicker}>Where each part comes from</span>
            <ul className={j.sources}>
              {[
                ["ctx", "Context", "Project instructions"],
                ["task", "Task", "Your message"],
                ["src", "Sources", "Project files"],
                ["out", "Output", "Project instructions"],
                ["chk", "Checks", "Project instructions"],
              ].map(([id, name, from]) => (
                <li key={id} data-part={id}>
                  <span className={j.swatch} />
                  <strong>{name}</strong>
                  <span className={j.from} data-you={from === "Your message" || !inProject || undefined}>
                    {inProject ? from : "Your message"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className={u.tip}>
            <Icon name="sparkle" /> Same answer, a quarter of the typing, and everyone on the team who uses the Project gets the same report format.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3.4 Plan, question, build ---------------- */

const LOOP: { id: string; name: string; you: string; claude: ReactNode; why: string }[] = [
  {
    id: "plan",
    name: "Plan",
    you: "I need a one-page proposal to move the Westside DC to a four-day receiving schedule. Before you write anything, outline your plan in five bullets.",
    claude: (
      <ol className={j.ol}>
        <li>Current schedule and volumes by weekday</li>
        <li>The proposed four-day schedule</li>
        <li>Staffing and overtime impact</li>
        <li>Risks: vendors who deliver on Fridays</li>
        <li>Recommendation and a 6-week trial</li>
      </ol>
    ),
    why: "You see the shape before Claude spends effort on it. Fixing a bullet is easier than fixing a page.",
  },
  {
    id: "question",
    name: "Question",
    you: "Good. Drop point 3, we'll cover staffing separately. What do you need from me before you write it? Ask your questions first.",
    claude: (
      <ol className={j.ol}>
        <li>Which weekday would you close: Friday or Monday?</li>
        <li>Can I use the vendor list in this Project to see who delivers on that day?</li>
        <li>Who is the proposal for: the DC manager or leadership?</li>
      </ol>
    ),
    why: "Claude says what's missing instead of guessing. You answer three questions, not rewrite three paragraphs.",
  },
  {
    id: "build",
    name: "Build",
    you: "Friday. Yes, use the vendor list. It's for leadership. Now write it, following the plan.",
    claude: (
      <p>
        <strong>Proposal: four-day receiving at Westside DC.</strong> Close inbound receiving on Fridays from April 7, for a six-week trial. Seven vendors deliver on Fridays today (vendor list, rows 4–19); five of them can move
        to Thursday… <span className={j.dim}>(one page)</span>
      </p>
    ),
    why: "The first draft is close because the plan and the gaps were settled first.",
  },
];

export function Loop() {
  const [n, setN] = useState(0);
  return (
    <div>
      <Head kicker="Prompts in a Project" title="Bigger tasks: plan, question, build" lede="For anything longer than an email, don't ask for the finished thing first. Three short messages beat one long one." />
      <div className={j.loopNav}>
        {LOOP.map((l, i) => (
          <button key={l.id} type="button" className={j.loopStep} aria-pressed={n === i} data-done={i < n || undefined} onClick={() => setN(i)}>
            <span className={j.loopNum}>{i + 1}</span> {l.name}
          </button>
        ))}
      </div>
      <div className={u.split}>
        <Thread title={NAME}>
          {LOOP.slice(0, n + 1).map((l, i) => (
            <div key={l.id} className={j.turn}>
              <You>{l.you}</You>
              {i < n ? <ClaudeStatic>{l.claude}</ClaudeStatic> : <Reply version={l.id}>{l.claude}</Reply>}
            </div>
          ))}
        </Thread>
        <div className={u.stack}>
          <div className={u.detail}>
            <span className={u.detailKicker}>
              Step {n + 1}: {LOOP[n].name}
            </span>
            <p>{LOOP[n].why}</p>
          </div>
          <Prompt text={LOOP[n].you} label={`Step ${n + 1} prompt`} compact />
          {n < LOOP.length - 1 && (
            <button type="button" className={u.btn} onClick={() => setN(n + 1)}>
              Next: {LOOP[n + 1].name} <Icon name="arrowRight" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function ClaudeStatic({ children }: { children: ReactNode }) {
  return <Claude>{children}</Claude>;
}

/* ---------------- 3.5 Prompts to keep ---------------- */

const LIBRARY: { kind: string; title: string; text: string }[] = [
  { kind: "Summarize", title: "Key terms of a contract", text: "From the attached agreement only, list the dates, notice periods, price changes, service levels and exit terms. Table: term, what it says, section. Flag anything unclear." },
  { kind: "Summarize", title: "Meeting notes to actions", text: "From these notes, list every action item with its owner and due date, sorted by date. Mark items with no owner. Don't include discussion, only actions." },
  { kind: "Summarize", title: "Long thread, short version", text: "Summarize this email thread in five bullets: what was decided, what is still open, and who is waiting on whom." },
  { kind: "Compare", title: "Two versions of a document", text: "Compare v3 with v2. Table: topic, v2, v3, what changes for the reader. Real changes only, not rewording. List anything removed." },
  { kind: "Compare", title: "Two quotes", text: "Compare the two attached quotes. Table: price, what's included, terms, delivery time, risks. Then say which you'd pick for [goal] and why, in two sentences." },
  { kind: "Draft", title: "An email from bullets", text: "Turn these bullets into an email to [audience]. Friendly and direct, under 150 words, with one clear ask in the last line." },
  { kind: "Draft", title: "Explain it to a newcomer", text: "Rewrite this for someone in their first week, with no jargon. Keep every fact; add a one-line definition for each term they might not know." },
  { kind: "Draft", title: "A one-page proposal", text: "Draft a one-page proposal to [decision-maker] for [change]. Sections: the problem, the proposal, cost, risks, next step. Before writing, ask me anything you need." },
  { kind: "Plan", title: "Plan before building", text: "Before you write anything, outline your plan in five bullets and list the questions you need me to answer." },
  { kind: "Plan", title: "Prompt the prompt", text: "I want to [goal]. Ask me the questions you need to do this well, then write the prompt you'd want me to send." },
  { kind: "Check", title: "Show your work", text: "For each point in your answer, give the section or line it comes from. Then list what you're least sure about." },
  { kind: "Check", title: "Challenge it", text: "Argue against your own answer. What assumptions did you make, and what would change your conclusion?" },
];
const KINDS = ["All", "Summarize", "Compare", "Draft", "Plan", "Check"];

export function Library() {
  const [kind, setKind] = useState("All");
  const items = LIBRARY.filter((x) => kind === "All" || x.kind === kind);
  return (
    <div>
      <Head kicker="Prompts in a Project" title="Prompts to keep" lede="Copy these into your own Projects. Replace anything in [brackets]." live />
      <div className={u.chips} role="group" aria-label="Filter prompts" style={{ marginBottom: "var(--s-6)" }}>
        {KINDS.map((k) => (
          <button key={k} type="button" className={u.chip} aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>
      <motion.div layout className={j.library}>
        <AnimatePresence initial={false}>
          {items.map((x) => (
            <motion.div key={x.title} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <div className={j.libHead}>
                <span className={j.libKind}>{x.kind}</span>
                <span className={j.libTitle}>{x.title}</span>
              </div>
              <Prompt text={x.text} compact label="Prompt" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
