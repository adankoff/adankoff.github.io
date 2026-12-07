import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, renderParts } from "../components/Kit";
import { Claude, MiniTable, Reply, Thread, You } from "../components/Chat";
import { Icon } from "../components/Icon";
import u from "./slides.module.css";
import j from "./Projects.module.css";

const NAME = "Weekly ops reporting";
const INSTRUCTIONS =
  "Act as an operations analyst at Lakeshore Supply Co. The weekly status report goes to the leadership team every Monday. Follow the template and match the tone of past reports. Keep reports to one page. Say which file each number comes from and flag anything missing.";
const FILES: { name: string; ext: string; size: string }[] = [
  { name: "Weekly status template", ext: "DOCX", size: "24 kB" },
  { name: "Status reports, last 4 weeks", ext: "PDF", size: "310 kB" },
  { name: "Vendor list 2027", ext: "XLSX", size: "48 kB" },
  { name: "Brightline service agreement", ext: "PDF", size: "190 kB" },
];
const CHATS: [string, string][] = [
  ["Status report: week of Mar 10", "Mar 10"],
  ["Compare two forklift quotes", "Mar 7"],
  ["Email to DC managers about dock hours", "Mar 5"],
  ["Brightline: late-delivery credits", "Mar 4"],
  ["Status report: week of Mar 3", "Mar 3"],
];

type Zone = "instr" | "context" | "chats" | "composer" | "title" | null;

/** A drawing of the real Project page: breadcrumb bar, title, chat box, Recents, and the side list. */
function ProjectScreen({
  hl,
  onZone,
  instr = true,
  files = true,
  chats = CHATS.length,
  typed,
  overlay,
}: {
  hl: Zone;
  onZone?: (z: Exclude<Zone, null>) => void;
  instr?: boolean;
  files?: boolean;
  chats?: number;
  typed?: string;
  overlay?: ReactNode;
}) {
  const click = (z: Exclude<Zone, null>) => (onZone ? { onClick: () => onZone(z), role: "button", tabIndex: 0, "data-click": true } : {});
  return (
    <div className={j.app} role="group" aria-label="Drawing of a Project page in Claude">
      <div className={j.appBar}>
        <span className={j.appCrumb}>
          Projects <span className={j.dim}>/</span> {NAME} <Icon name="chevron" size={12} />
        </span>
        <span className={j.appBarRight}>
          <Icon name="search" size={14} />
          <Icon name="pin" size={14} />
          <span className={j.shareBtn}>Share</span>
        </span>
      </div>
      <div className={j.appBody}>
        <div className={j.appMain}>
          <h3 className={j.appTitle} data-hl={hl === "title" || undefined}>
            {NAME}
          </h3>
          <div className={j.appComposer} data-hl={hl === "composer" || undefined}>
            <span className={typed ? undefined : j.dim}>{typed ?? `New session in ${NAME}`}</span>
            <div className={j.composerRow}>
              <Icon name="plus" size={14} />
              <span className={j.composerRight}>
                <Icon name="mic" size={13} />
                <Icon name="wave" size={13} />
              </span>
            </div>
          </div>
          <div className={j.modelRow}>
            Opus 5.5 <span className={j.dim}>Medium</span>
          </div>
          <div className={j.recents} data-hl={hl === "chats" || undefined} {...click("chats")}>
            <span className={j.recentsHead}>Recents</span>
            {chats === 0 && <span className={j.dim}>No chats yet</span>}
            {CHATS.slice(0, chats).map(([c, d]) => (
              <div key={c} className={j.recentRow}>
                <span>{c}</span>
                <span className={j.dim}>{d}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={j.appSide}>
          <div className={j.sideRow} data-hl={hl === "instr" || undefined} {...click("instr")}>
            <Icon name="sliders" size={14} />
            <span>Instructions</span>
            <span className={j.sideAct}>{instr ? "Edit" : "Add"}</span>
          </div>
          <div className={j.sideRow} data-hl={hl === "context" || undefined} {...click("context")}>
            <Icon name="artifacts" size={14} />
            <span>
              Context {files && <span className={j.dim}>{FILES.length} files</span>}
            </span>
            <span className={j.sideAct}>Add</span>
          </div>
          <div className={j.sideRow}>
            <Icon name="brain" size={14} />
            <span>Memory</span>
            <span className={j.sideAct}>View</span>
          </div>
          <div className={j.sideRow}>
            <Icon name="clock" size={14} />
            <span>Scheduled</span>
            <span className={j.sideAct}>Add</span>
          </div>
          <span className={j.private}>Private</span>
        </div>
      </div>
      <AnimatePresence>
        {overlay && (
          <motion.div className={j.scrim} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
            {overlay}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- 3.1 What a Project holds ---------------- */

const HOLDS: { id: "instr" | "context" | "chats"; title: string; body: string; tip: string }[] = [
  {
    id: "instr",
    title: "Instructions",
    body: "A paragraph Claude reads at the start of every chat in this Project: the role to play, the audience, the format, the rules.",
    tip: "Your Settings instructions apply everywhere. Project instructions apply only inside this Project.",
  },
  {
    id: "context",
    title: "Context",
    body: "The files the Project keeps: templates, examples, policies and reference sheets. Upload them once and every chat can use them.",
    tip: "Add a past example of good work. Claude copies its structure and tone.",
  },
  {
    id: "chats",
    title: "Recents",
    body: "Every chat you start from the box at the top of the Project. Each one begins with the same instructions and files, so you can keep each chat to one topic.",
    tip: "One Project, many short chats: one per report, question or draft.",
  },
];

export function Holds() {
  const [id, setId] = useState<"instr" | "context" | "chats">("instr");
  const h = HOLDS.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="A Project is a home for work you repeat" />
      <div className={j.wideSplit}>
        <ProjectScreen hl={id} onZone={(z) => (z === "instr" || z === "context" || z === "chats") && setId(z)} />
        <div className={u.stack}>
          <div className={j.holdTabs} role="tablist">
            {HOLDS.map((x) => (
              <button key={x.id} type="button" role="tab" aria-selected={id === x.id} className={j.holdTab} onClick={() => setId(x.id)}>
                {x.title}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={id} className={u.detail} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <h2 className={u.detailTitle}>{h.title}</h2>
              <p>{h.body}</p>
              <div className={u.tip}>
                <Icon name="sparkle" /> {h.tip}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3.2 Build one, step by step ---------------- */

const STEPS: { title: string; body: string; prompt?: string }[] = [
  { title: "Create it", body: "Sidebar → Projects → New project. Name it after the work, not a date. The other fields are optional." },
  { title: "Add instructions", body: "Next to Instructions, click Add. Say who Claude should be, who reads the output, the format and the rules.", prompt: INSTRUCTIONS },
  { title: "Add files", body: "Next to Context, click Add. Upload the template, a few good past examples and the reference sheets you check against." },
  { title: "Chat inside it", body: "Type in the box at the top of the Project page. The prompt can be short, because the Project carries the context." },
];

function NewProjectModal() {
  return (
    <div className={j.modal}>
      <div className={j.modalHead}>
        New project <Icon name="x" size={14} />
      </div>
      <label className={j.modalLabel}>Name</label>
      <div className={j.modalInput} data-hl>
        <Icon name="projects" size={13} /> {NAME}
      </div>
      <label className={j.modalLabel}>
        What do you want to work on? <span className={j.dim}>(optional)</span>
      </label>
      <div className={j.modalArea}>Monday status report for the leadership team</div>
      <div className={j.modalBox}>
        <span>
          Context <span className={j.dim}>(optional)</span>
        </span>
        <Icon name="plus" size={13} />
      </div>
      <div className={j.modalFoot}>
        <span className={j.ghostBtn}>Cancel</span>
        <span className={j.darkBtn}>Create project</span>
      </div>
    </div>
  );
}

function InstructionsModal() {
  return (
    <div className={j.modal} data-wide>
      <div className={j.modalHead}>Set project instructions</div>
      <p className={j.modalSub}>Provide Claude with relevant instructions and information for chats within {NAME}.</p>
      <div className={j.modalArea} data-tall data-hl>
        {INSTRUCTIONS}
      </div>
      <div className={j.modalFoot}>
        <span className={j.ghostBtn}>Cancel</span>
        <span className={j.darkBtn}>Save instructions</span>
      </div>
    </div>
  );
}

function ContextModal() {
  return (
    <div className={j.modal} data-wide>
      <div className={j.modalHead}>
        Context
        <span className={j.modalTools}>
          <Icon name="search" size={13} /> Select <b>Add</b> <Icon name="x" size={13} />
        </span>
      </div>
      <div className={j.fileHead}>
        <span>Name</span>
        <span>Size</span>
      </div>
      {FILES.map((f, i) => (
        <motion.div key={f.name} className={j.fileRow} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
          <span>
            <Icon name="doc" size={13} /> {f.name} <span className={j.dim}>{f.ext}</span>
          </span>
          <span className={j.dim}>{f.size}</span>
        </motion.div>
      ))}
      <div className={j.capacity}>
        <span />
      </div>
      <span className={j.dim}>{FILES.length} files · 1% of project capacity used</span>
    </div>
  );
}

export function Build() {
  const [step, setStep] = useState(0);
  const overlay = step === 0 ? <NewProjectModal /> : step === 1 ? <InstructionsModal /> : step === 2 ? <ContextModal /> : null;
  return (
    <div>
      <Head title="Build one in four steps" />
      <div className={j.wideSplit}>
        <ProjectScreen
          hl={step === 1 ? "instr" : step === 2 ? "context" : step === 3 ? "composer" : null}
          instr={step >= 2}
          files={step >= 3}
          chats={step >= 3 ? 3 : 0}
          typed={step >= 3 ? "Draft this week's status report from the notes below." : undefined}
          overlay={overlay}
        />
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
          {step < 3 && (
            <button type="button" className={u.btn} onClick={() => setStep(step + 1)}>
              Next step <Icon name="arrowRight" />
            </button>
          )}
        </div>
      </div>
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
        title="Same task, a much shorter prompt"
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
      <Head title="Bigger tasks: plan, question, build" />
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
      <Head title="Prompts to keep" />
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
