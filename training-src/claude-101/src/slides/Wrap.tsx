import { useState } from "react";
import { Head, Prompt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { sectionProgress, useDeck } from "../deck";
import u from "./slides.module.css";
import w from "./Wrap.module.css";

/* ---------------- 6.1 Ideas by role ---------------- */

type Tool = "Prompt" | "Project" | "Skill" | "Artifact";
type UseCase = { tool: Tool; title: string; claude: string; you: string; prompt: string };

const ROLES: { id: string; label: string; icon: IconName; cases: UseCase[] }[] = [
  {
    id: "ops",
    label: "Operations",
    icon: "gauge",
    cases: [
      {
        tool: "Prompt",
        title: "Sort supplier delays",
        claude: "Pulls every delay out of a week of emails.",
        you: "Decide which customers to call.",
        prompt: "Here are this week's supplier emails. List every delayed order in a table: supplier, order number, new date, reason. Flag any without a new date.",
      },
      {
        tool: "Project",
        title: "Answer SOP questions",
        claude: "Answers from the SOP files, with the page.",
        you: "Confirm before changing how the floor works.",
        prompt: "Using only the SOP files in this Project, how do we handle a damaged pallet on receipt? Quote the page.",
      },
      {
        tool: "Artifact",
        title: "Delivery tracker",
        claude: "Builds a tracker from the spreadsheet.",
        you: "Own the numbers you report.",
        prompt: "Build a tracker from this spreadsheet showing on-time deliveries by route and week. Highlight routes under 90%.",
      },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    icon: "sliders",
    cases: [
      {
        tool: "Prompt",
        title: "Explain a variance",
        claude: "Finds the biggest changes and suggests causes.",
        you: "Confirm the cause with the budget owner.",
        prompt: "Compare October and November in the attached expense report. List the five biggest changes by department, with a likely reason for each marked as a guess.",
      },
      {
        tool: "Prompt",
        title: "Check an invoice",
        claude: "Compares each line to the contract.",
        you: "Decide whether to dispute it.",
        prompt: "Compare this invoice to the attached contract. List any line where the rate or quantity doesn't match, with the contract clause.",
      },
      {
        tool: "Skill",
        title: "Month-end commentary",
        claude: "Writes the commentary the same way every month.",
        you: "Sign off before it goes to leadership.",
        prompt: "Run the Month-end commentary Skill on the attached trial balance.",
      },
    ],
  },
  {
    id: "sales",
    label: "Sales",
    icon: "globe",
    cases: [
      {
        tool: "Prompt",
        title: "Prep for a call",
        claude: "Turns account notes into a one-page brief.",
        you: "Choose what to raise.",
        prompt: "From these account notes, write a one-page brief for tomorrow's call with Northgate: open orders, recent issues, renewal date and three questions to ask.",
      },
      {
        tool: "Project",
        title: "Draft a proposal",
        claude: "Drafts in house style from the product sheets.",
        you: "Set the price and terms.",
        prompt: "Draft a proposal for Harbor Fleet for 40 pallets a month, using the product sheets and proposal template in this Project. Leave pricing as [TBD].",
      },
      {
        tool: "Prompt",
        title: "Write the follow-up",
        claude: "Drafts the email from your call notes.",
        you: "Read it and send it yourself.",
        prompt: "Turn my call notes into a follow-up email to Cedar Pallet: what we agreed, next steps and dates. Friendly, under 150 words.",
      },
    ],
  },
  {
    id: "people",
    label: "People and HR",
    icon: "user",
    cases: [
      {
        tool: "Prompt",
        title: "Write a job posting",
        claude: "Drafts the posting from your notes.",
        you: "Check it's accurate and fair.",
        prompt: "Write a job posting for a warehouse shift lead from these notes. Plain language. List must-haves apart from nice-to-haves.",
      },
      {
        tool: "Project",
        title: "Answer policy questions",
        claude: "Answers from the handbook, with the section.",
        you: "Handle anything personal yourself.",
        prompt: "Using only the employee handbook in this Project, how many days of bereavement leave do we offer? Cite the section.",
      },
      {
        tool: "Skill",
        title: "Onboarding plan",
        claude: "Builds a first-two-weeks plan the same way each time.",
        you: "Adjust it for the person.",
        prompt: "Run the Onboarding plan Skill for a new inside-sales rep starting Monday.",
      },
    ],
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: "palette",
    cases: [
      {
        tool: "Prompt",
        title: "Rewrite for customers",
        claude: "Rewrites a staff update for customers.",
        you: "Approve every claim.",
        prompt: "Rewrite this product update for customers instead of staff. Under 120 words, no internal jargon.",
      },
      {
        tool: "Prompt",
        title: "Subject lines",
        claude: "Offers options in different styles.",
        you: "Pick one and test it.",
        prompt: "Give me ten subject lines for this newsletter in three styles: plain, curious and urgent. Mark your favourite and say why.",
      },
      {
        tool: "Artifact",
        title: "Campaign calendar",
        claude: "Lays the plan out week by week.",
        you: "Own the dates and budget.",
        prompt: "Build a calendar for the spring campaign from this plan: channels as rows, weeks as columns.",
      },
    ],
  },
  {
    id: "managers",
    label: "Managers",
    icon: "book",
    cases: [
      {
        tool: "Prompt",
        title: "Notes to actions",
        claude: "Pulls decisions and actions from meeting notes.",
        you: "Confirm the owners and dates.",
        prompt: "From these meeting notes, list the decisions, the actions with owner and due date, and the open questions.",
      },
      {
        tool: "Project",
        title: "Weekly summary",
        claude: "Drafts your update from the team's notes.",
        you: "Decide what gets shared upward.",
        prompt: "Using this week's team updates in this Project, draft my Friday summary for my director: wins, risks and asks. Under 200 words.",
      },
      {
        tool: "Prompt",
        title: "Prepare feedback",
        claude: "Helps you structure what to say.",
        you: "Have the conversation.",
        prompt: "Help me structure feedback for a team member who missed two deadlines: what happened, the impact and what I need next. Specific and kind.",
      },
    ],
  },
];

export function Roles() {
  const [r, setR] = useState(ROLES[0].id);
  const role = ROLES.find((x) => x.id === r)!;
  return (
    <div>
      <Head title="Ideas for your role" live />
      <div className={w.roles} role="tablist">
        {ROLES.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={r === x.id} className={w.roleTab} onClick={() => setR(x.id)}>
            <Icon name={x.icon} size={18} /> {x.label}
          </button>
        ))}
      </div>
      <ul className={w.cases} role="tabpanel">
        {role.cases.map((c) => (
          <li key={c.title} className={w.case}>
            <span className={w.caseTool}>{c.tool}</span>
            <span className={w.caseTitle}>{c.title}</span>
            <dl className={w.split2}>
              <div>
                <dt>Claude</dt>
                <dd>{c.claude}</dd>
              </div>
              <div>
                <dt>You</dt>
                <dd>{c.you}</dd>
              </div>
            </dl>
            <Prompt text={c.prompt} compact label="Try" />
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- 6.2 Quick reference ---------------- */

const REF: { title: string; items: [string, string][] }[] = [
  {
    title: "A strong prompt",
    items: [
      ["Context", "Who you are, who it's for, why."],
      ["Task", "The one job, in a verb."],
      ["Sources", "Which files to use, and only those."],
      ["Output", "Format, length, audience."],
      ["Checks", "Cite the source, flag what's unsure."],
    ],
  },
  {
    title: "When the answer isn't right",
    items: [
      ["Say what to change", "Name the column, the length, the tone."],
      ["Edit your message", "Fix the prompt and resend."],
      ["Start fresh", "New chat, better prompt."],
      ["Ask for the source", "“Which page is that from?”"],
      ["Ask how to ask", "“What do you need to know first?”"],
    ],
  },
  {
    title: "Before you use it",
    items: [
      ["Risk", "What happens if this is wrong?"],
      ["Reason", "Ask for the source or reasoning."],
      ["Challenge", "Test the assumptions."],
      ["Review", "A person checks it before it's shared."],
    ],
  },
  {
    title: "Where it goes",
    items: [
      ["Prompt", "A one-off task."],
      ["Project", "Recurring work with the same files."],
      ["Skill", "A method many people run the same way."],
      ["Artifact", "Something to use, change and share."],
    ],
  },
  {
    title: "Habits that save usage",
    items: [
      ["New topic, new chat", "Long chats cost more."],
      ["Ask about the part you need", "Not the whole 80 pages."],
      ["Files in a Project", "Upload once."],
      ["Right model for the job", "Fast for quick rewrites."],
    ],
  },
];

const FOUR_D: [string, string][] = [
  ["Delegate", "Decide what Claude does and what stays with you."],
  ["Describe", "Say what you want, with context and an example."],
  ["Discern", "Judge what comes back before you trust it."],
  ["Diligence", "Own what you share, and be open about using AI."],
];

export function QuickRef() {
  return (
    <div>
      <Head title="Keep this: quick reference" />
      <div className={w.card} data-print>
        <div className={w.cardHead}>
          <strong>Claude 101 · Quick reference</strong>
          <button type="button" className={`${u.btn} ${u.btnGhost} ${w.noPrint}`} onClick={() => window.print()}>
            <Icon name="doc" /> Print or save as PDF
          </button>
        </div>
        <div className={w.refGrid}>
          {REF.map((g) => (
            <section key={g.title} className={w.refCol}>
              <h2 className={w.refTitle}>{g.title}</h2>
              <dl className={w.refList}>
                {g.items.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
        <div className={w.fourD}>
          <strong className={w.fourDTitle}>Four habits</strong>
          {FOUR_D.map(([k, v]) => (
            <p key={k}>
              <b>{k}.</b> {v}
            </p>
          ))}
          <small className={w.credit}>From the AI Fluency framework by Rick Dakan and Joseph Feller.</small>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 6.3 Glossary ---------------- */

const GLOSSARY: [string, string][] = [
  ["Artifact", "Something Claude builds beside the chat: a document, table, chart, diagram or small app."],
  ["Chat", "One conversation. Start a new one for each new topic."],
  ["Connector", "An approved link to another tool, such as email or file storage, using the access you already have."],
  ["Context", "The background Claude needs: goal, role, documents, constraints, what good looks like."],
  ["Effort", "How long Claude thinks before answering. Higher for hard, multi-step problems."],
  ["Hallucination", "A confident answer that is made up. Ask for the source to catch it."],
  ["Instructions", "Text Claude reads in every chat (Settings) or every chat in one Project."],
  ["Memory", "What Claude remembers about you between chats. You can view and correct it."],
  ["Model", "The version of Claude that answers. Faster or more capable."],
  ["Project", "A home for related chats, with shared files and instructions."],
  ["Prompt", "What you type: the request and what Claude needs to do it well."],
  ["Research", "A mode where Claude searches many sources and writes a cited report. Takes longer."],
  ["Scheduled task", "A prompt Claude runs on its own at a set time, such as every Monday morning."],
  ["Skill", "A saved set of steps Claude follows, so a task comes out the same way for everyone."],
  ["Usage limit", "How much you can use Claude in a period. Long chats and big files use more."],
];

export function Glossary() {
  return (
    <div>
      <Head title="Glossary" />
      <dl className={w.glossary}>
        {GLOSSARY.map(([term, def]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{def}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ---------------- 6.4 The next level ---------------- */

const LEVELS: { icon: IconName; title: string; body: string; prompt: string }[] = [
  {
    icon: "chat",
    title: "Ask well",
    body: "Give context, sources and the output you want. Check what matters.",
    prompt: "I'm preparing the monthly vendor report for leadership. Using only the attached spreadsheet, list every contract renewing in the next 90 days in a table, with the notice deadline. Flag anything you can't find.",
  },
  {
    icon: "projects",
    title: "Save it",
    body: "When you ask the same thing every week, put the files and instructions in a Project, or turn the steps into a Skill.",
    prompt: "Turn what we just did into a Skill called “Monthly vendor report”, with the steps, the files it uses, the output table and the checks.",
  },
  {
    icon: "clock",
    title: "Automate it",
    body: "Have Claude run it on a schedule, using connectors to reach the files, and send you a draft to review.",
    prompt: "Every first Monday of the month at 8 am, run the Monthly vendor report Skill on the latest vendor spreadsheet and send me the draft to review.",
  },
];

export function NextLevel() {
  return (
    <div>
      <Head title="The next level" live />
      <ol className={w.levels}>
        {LEVELS.map((l, i) => (
          <li key={l.title} className={w.level}>
            <span className={w.levelTop}>
              <span className={w.levelIcon}>
                <Icon name={l.icon} size={20} />
              </span>
              <span className={w.levelNum}>{i + 1}</span>
            </span>
            <span className={w.levelTitle}>{l.title}</span>
            <span className={w.levelBody}>{l.body}</span>
            <Prompt text={l.prompt} compact label="Try" />
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------- 6.5 Done ---------------- */

export function Done() {
  const { sections, seen, goTo } = useDeck();
  const course = sections.filter((x) => x.num !== "0" && x.id !== "wrap");
  return (
    <div>
      <Head title="You've finished Claude 101" />
      <div className={u.split}>
        <ul className={w.doneList}>
          {course.map((sec) => {
            const p = sectionProgress(sec, seen);
            return (
              <li key={sec.id}>
                <button type="button" onClick={() => goTo(`${sec.id}/${sec.slides[0].id}`)} data-complete={p.complete || undefined}>
                  <span className={w.doneTick}>{p.complete ? <Icon name="check" size={14} stroke={2.6} /> : sec.num}</span>
                  <span className={w.doneTitle}>{sec.title}</span>
                  <span className={w.doneCount}>
                    {p.done} / {p.total}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className={u.stack}>
          <div className={u.detail}>
            <h2 className={u.detailTitle}>This week</h2>
            <p>Pick one task you do every week. Write a strong prompt for it, run it in Claude, and save what works in a Project.</p>
          </div>
          <div className={w.doneActions}>
            <button type="button" className={u.btn} onClick={() => goTo("wrap/reference")}>
              <Icon name="doc" /> Quick reference
            </button>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => goTo("start/welcome")}>
              <Icon name="arrowLeft" /> Back to the start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
