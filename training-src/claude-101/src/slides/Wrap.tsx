import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { sectionProgress, useDeck } from "../deck";
import u from "./slides.module.css";
import w from "./Wrap.module.css";

/* ---------------- 6.1 Quick reference ---------------- */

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
      ["Hand-off", "A multi-step task that ends in a file."],
      ["Scheduled task", "Work that repeats on a timetable."],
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
      </div>
    </div>
  );
}

/* ---------------- 6.2 Glossary ---------------- */

const GLOSSARY: [string, string][] = [
  ["Artifact", "Something Claude builds beside the chat: a document, table, chart, diagram or small app."],
  ["Chat", "One conversation. Start a new one for each new topic."],
  ["Connector", "An approved link to another tool, such as email or file storage, using the access you already have."],
  ["Cowork", "Where you hand Claude a multi-step task on your files. It shows its plan and each step, and you can stop it."],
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

/* ---------------- 6.3 The next level ---------------- */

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
  {
    icon: "code",
    title: "Build it",
    body: "Propose a Skill or tool for your team's process, and build it with the people who run it. That's Claude 201.",
    prompt: "Here is how my team handles [process] today, step by step. Suggest which steps a shared Skill could do, what stays with people, and what the Skill would need from us.",
  },
];

export function NextLevel() {
  return (
    <div>
      <Head title="The next level" />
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
          </li>
        ))}
      </ol>
      <TryIt items={LEVELS.map((l) => ({ label: l.title, text: l.prompt }))} />
    </div>
  );
}

/* ---------------- 6.4 Done ---------------- */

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
