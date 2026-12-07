import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AppWindow, PLUS_ITEMS, type Region } from "../components/AppWindow";
import { Head, Prompt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import u from "./slides.module.css";
import d from "./Desktop.module.css";

const DISCLAIMER = "A drawing of the Claude desktop app. Menus change between versions, so yours may look slightly different.";

/* ---------------- 1.1 Tour the window ---------------- */

const TOUR: { region: Region; title: string; body: string; tip?: string }[] = [
  { region: "modes", title: "Modes", body: "Switch between chatting and other modes, such as Code for software work. Everything in this course happens in Chat." },
  { region: "new", title: "New chat", body: "Starts a clean conversation. Claude re-reads the whole chat every time you send a message, so a fresh chat keeps answers sharp.", tip: "New topic, new chat." },
  { region: "search", title: "Search", body: "Finds any past chat by a word you remember from it." },
  { region: "projects", title: "Projects", body: "Workspaces for recurring work: instructions and files that every chat inside the Project starts with. Section 3 covers them." },
  { region: "artifacts", title: "Artifacts", body: "Everything Claude has built for you, such as documents, dashboards and small apps, in one place. Section 5 covers them." },
  { region: "scheduled", title: "Scheduled", body: "Tasks Claude runs on a timetable, such as a report every Monday at 8:00. Your organization decides whether it's on." },
  { region: "recents", title: "Recents", body: "Your latest chats. Click one to pick up where you left off." },
  { region: "account", title: "Your account", body: "Opens Settings: your instructions, memory, connectors and usage. You'll set this up two slides from now." },
  { region: "composer", title: "Message box", body: "Type your request here. Enter sends; Shift+Enter starts a new line. You can drag files straight into it." },
  { region: "plus", title: "The + button", body: "Attach files and turn on connectors and other tools for this chat. Next slide." },
  { region: "project", title: "Project picker", body: "Start this chat inside one of your Projects so it gets that Project's instructions and files." },
  { region: "model", title: "Model and effort", body: "Which Claude model answers, and how hard it thinks. Leave the default unless you have a reason. More on this soon." },
];

export function Tour() {
  const [i, setI] = useState(1);
  const numbers = Object.fromEntries(TOUR.map((t, n) => [t.region, n + 1])) as Partial<Record<Region, number>>;
  const item = TOUR[i];
  return (
    <div>
      <Head kicker="Find your way around" title="Tour the window" lede="Click a number on the drawing, or an item in the list, to see what it does." />
      <div className={u.split}>
        <div>
          <AppWindow numbers={numbers} active={item.region} onRegion={(r) => setI(TOUR.findIndex((t) => t.region === r))} />
          <p className={u.disclaimer}>{DISCLAIMER}</p>
        </div>
        <div className={u.stack}>
          <AnimatePresence mode="wait">
            <motion.div key={item.region} className={u.detail} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <span className={u.detailKicker}>
                {i + 1} of {TOUR.length}
              </span>
              <h2 className={u.detailTitle}>{item.title}</h2>
              <p>{item.body}</p>
              {item.tip && (
                <div className={u.tip}>
                  <Icon name="sparkle" /> {item.tip}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
          <div className={d.tourNav}>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setI((i - 1 + TOUR.length) % TOUR.length)} aria-label="Previous item">
              <Icon name="arrowLeft" />
            </button>
            <div className={d.dots}>
              {TOUR.map((t, n) => (
                <button key={t.region} type="button" className={d.dot} aria-pressed={n === i} aria-label={t.title} onClick={() => setI(n)} />
              ))}
            </div>
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => setI((i + 1) % TOUR.length)} aria-label="Next item">
              <Icon name="arrowRight" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 1.2 The + button ---------------- */

const PLUS_INFO: Record<string, { title: string; body: string; tip?: string }> = {
  files: { title: "Upload or add files", body: "PDFs, Word and Excel files, slides, images and text. Claude reads them for this chat only.", tip: "Remove names and numbers you wouldn't email to a colleague outside your team." },
  connectors: {
    title: "Connectors",
    body: "Switch on links to tools your organization has approved, such as email, calendar or shared drives. Set them up once in Settings → Connectors.",
    tip: "Claude sees only what you can already see. Turn on what this task needs, nothing more.",
  },
  plugins: { title: "Skills & plugins", body: "Saved playbooks and add-ons Claude can use. You rarely need this menu: ask in plain English and Claude picks the right Skill. Section 4 covers Skills." },
  research: { title: "Research", body: "For bigger questions, Claude searches many sources, reads them and comes back with a cited report. Takes minutes, not seconds." },
  memory: { title: "Memory", body: "Lets Claude use what it remembers from your past chats. Switch it off for a chat that should start with a clean slate." },
};

export function PlusButton() {
  const [pick, setPick] = useState("files");
  const info = PLUS_INFO[pick];
  return (
    <div>
      <Head kicker="Find your way around" title="The + button: files, connectors and tools" lede="This menu decides what Claude can use in this chat. Click each item." />
      <div className={u.split}>
        <div>
          <AppWindow menu="plus" menuActive={pick} onMenuItem={setPick} active="plus" />
          <p className={u.disclaimer}>{DISCLAIMER}</p>
        </div>
        <div className={u.stack}>
          <div className={u.chips} role="group" aria-label="Menu items">
            {PLUS_ITEMS.map((it) => (
              <button key={it.id} type="button" className={u.chip} aria-pressed={pick === it.id} onClick={() => setPick(it.id)}>
                {it.label}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={pick} className={u.detail} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
              <h2 className={u.detailTitle}>{info.title}</h2>
              <p>{info.body}</p>
              {info.tip && (
                <div className={u.tip}>
                  <Icon name="lock" /> {info.tip}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 1.3 Pick a model ---------------- */

const TIERS = [
  { id: "fast", label: "Quick and routine", ex: "Reformatting, short drafts, quick questions.", model: "The fastest models" },
  { id: "default", label: "Most work", ex: "Summaries, tables, comparisons, emails.", model: "The default model" },
  { id: "top", label: "Hard problems", ex: "Long, complex analysis with many steps.", model: "The most capable model" },
] as const;
type Tier = (typeof TIERS)[number]["id"];

const MODEL_TIER: Record<string, Tier> = { fast: "fast", mid: "fast", default: "default", top: "top" };

const QUIZ: { task: string; answer: Tier; why: string }[] = [
  { task: "Turn these bullet points into a polite two-line email.", answer: "fast", why: "A short rewrite. Any model does it well; a faster one does it sooner." },
  { task: "Summarize a 20-page vendor contract into a table of dates and obligations.", answer: "default", why: "Everyday document work: the default model is built for it." },
  { task: "Compare three years of budgets, find the drivers of a cost increase and propose options.", answer: "top", why: "Many steps and judgment calls: worth the most capable model and more effort." },
  { task: "Fix the spelling in this paragraph.", answer: "fast", why: "Quick and routine." },
];

export function Models() {
  const [model, setModel] = useState("default");
  const [answers, setAnswers] = useState<Record<number, Tier>>({});
  const tier = model === "effort" ? null : MODEL_TIER[model];
  return (
    <div>
      <Head
        kicker="Find your way around"
        title="Pick a model, or leave the default"
        lede="The default handles most work. Go lighter for quick jobs and stronger for hard ones. Model names change; the one-line descriptions tell you what each is for."
      />
      <div className={u.split}>
        <div>
          <AppWindow menu="model" menuActive={model} onMenuItem={setModel} active="model" />
          <p className={u.disclaimer}>{DISCLAIMER}</p>
        </div>
        <div className={u.stack}>
          {model === "effort" ? (
            <div className={u.detail}>
              <h2 className={u.detailTitle}>Effort</h2>
              <p>How long Claude thinks before it answers. Higher effort helps with hard, multi-step problems and takes longer. Medium suits most work.</p>
            </div>
          ) : (
            <div className={d.tiers}>
              {TIERS.map((t) => (
                <div key={t.id} className={d.tier} data-on={tier === t.id || undefined}>
                  <span className={d.tierLabel}>{t.label}</span>
                  <span className={d.tierEx}>{t.ex}</span>
                  <span className={d.tierModel}>{t.model}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <h2 className={d.quizTitle}>Which would you pick?</h2>
      <div className={d.quiz}>
        {QUIZ.map((q, n) => {
          const a = answers[n];
          return (
            <div key={q.task} className={d.quizRow}>
              <p className={d.quizTask}>“{q.task}”</p>
              <div className={u.chips} role="group" aria-label="Pick a tier">
                {TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={u.chip}
                    aria-pressed={a === t.id}
                    data-result={a === t.id ? (t.id === q.answer ? "ok" : "bad") : undefined}
                    onClick={() => setAnswers((p) => ({ ...p, [n]: t.id }))}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <p className={u.feedback} aria-live="polite">
                {a && (a === q.answer ? <span className={u.ok}>Yes. </span> : <span className={u.bad}>Not quite. </span>)}
                {a && q.why}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- 1.4 Set Claude up once ---------------- */

const SNIPPETS: { group: "role" | "short" | "style"; label: string; text: string }[] = [
  { group: "role", label: "Operations", text: "I'm an operations coordinator at Lakeshore Supply Co., a building-supplies distributor. I manage vendor contracts and the weekly status report." },
  { group: "role", label: "HR", text: "I work in HR at Lakeshore Supply Co. I write policies, job postings and onboarding material." },
  { group: "role", label: "Finance", text: "I lead a small finance team at Lakeshore Supply Co. I review budgets, forecasts and vendor invoices." },
  { group: "short", label: "Team shorthand", text: "Shorthand we use: PO (purchase order), SLA (service-level agreement), DC (distribution centre)." },
  { group: "style", label: "Tables for lists", text: "Use tables for lists and comparisons." },
  { group: "style", label: "Short answers", text: "Keep answers short unless I ask for detail." },
  { group: "style", label: "Flag gaps", text: "When you use a document, say which section each fact comes from, and tell me when something is missing or unclear." },
];

const GROUPS = [
  { id: "role", label: "Your role and company" },
  { id: "short", label: "Your team's shorthand" },
  { id: "style", label: "How you like answers" },
] as const;

const SETTINGS_NAV: { icon: IconName; label: string; on?: boolean }[] = [
  { icon: "user", label: "Account" },
  { icon: "gauge", label: "Usage" },
  { icon: "palette", label: "Appearance" },
  { icon: "sparkle", label: "Your Claude", on: true },
  { icon: "sliders", label: "Capabilities" },
  { icon: "plug", label: "Connectors" },
  { icon: "lock", label: "Privacy" },
];

export function SetUp() {
  const [picked, setPicked] = useState<string[]>([]);
  const [mem, setMem] = useState({ search: true, generate: true });
  const toggle = (label: string) => setPicked((p) => (p.includes(label) ? p.filter((x) => x !== label) : [...p, label]));
  const chosen = SNIPPETS.filter((sn) => picked.includes(sn.label));
  const text = chosen.map((sn) => sn.text).join("\n");
  const has = (g: string) => chosen.some((sn) => sn.group === g);
  const pickRole = (label: string) =>
    setPicked((p) => {
      const others = p.filter((x) => SNIPPETS.find((sn) => sn.label === x)?.group !== "role");
      return p.includes(label) ? others : [...others, label];
    });

  return (
    <div>
      <Head
        kicker="Make Claude yours"
        title="Set Claude up once: instructions and memory"
        lede="A few sentences in Settings → Your Claude, and every chat starts knowing who you are. Build some below."
        live
      />
      <div className={u.split}>
        <div>
          <div className={d.settings} role="group" aria-label="Drawing of the Settings window">
            <div className={d.setHead}>
              Settings <Icon name="x" size={14} />
            </div>
            <div className={d.setBody}>
              <ul className={d.setNav}>
                {SETTINGS_NAV.map((n) => (
                  <li key={n.label} data-on={n.on || undefined}>
                    <Icon name={n.icon} size={14} /> {n.label}
                  </li>
                ))}
              </ul>
              <div className={d.setMain}>
                <h3 className={d.setH}>Instructions</h3>
                <p className={d.setSub}>Claude keeps these in mind in every chat.</p>
                <div className={d.instr} aria-live="polite">
                  {text ? <AnimatedText text={text} /> : <span className={d.instrEmpty}>Pick a sentence on the right to start →</span>}
                </div>
                <h3 className={d.setH}>Memory</h3>
                <Toggle label="Search and reference chats" sub="Claude can look up details in your past chats." on={mem.search} onChange={(v) => setMem((m) => ({ ...m, search: v }))} />
                <Toggle label="Generate memory from chats" sub="Claude keeps notes about you and your work between chats." on={mem.generate} onChange={(v) => setMem((m) => ({ ...m, generate: v }))} />
                <div className={d.setRow}>
                  <span>
                    <span className={d.setLabel}>Claude's memory</span>
                    <span className={d.setSub}>View, edit or delete what it remembers.</span>
                  </span>
                  <span className={d.fakeBtn}>Open</span>
                </div>
              </div>
            </div>
          </div>
          <p className={u.disclaimer}>{DISCLAIMER}</p>
        </div>

        <div className={u.stack}>
          {GROUPS.map((g) => (
            <div key={g.id} className={d.group}>
              <div className={d.groupHead}>
                <span className={d.check} data-on={has(g.id) || undefined}>
                  {has(g.id) && <Icon name="check" size={12} stroke={2.4} />}
                </span>
                {g.label}
              </div>
              <div className={u.chips}>
                {SNIPPETS.filter((sn) => sn.group === g.id).map((sn) => (
                  <button key={sn.label} type="button" className={u.chip} aria-pressed={picked.includes(sn.label)} onClick={() => (g.id === "role" ? pickRole(sn.label) : toggle(sn.label))}>
                    {sn.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className={u.tip}>
            <Icon name="sparkle" />
            <span>
              {has("role") && has("short") && has("style")
                ? "That's a complete set. Write yours in your own words, then check Claude's memory every few weeks and correct anything wrong."
                : "Good instructions cover all three: who you are, the words your team uses, and how you like answers."}
            </span>
          </div>
          {has("role") && has("short") && has("style") && <Prompt label="Your instructions, to adapt" text={text} compact />}
        </div>
      </div>
    </div>
  );
}

function AnimatedText({ text }: { text: string }) {
  // Types out only the newly added tail, so earlier sentences stay put.
  const [shown, setShown] = useState(text);
  const prev = useRef(text);
  useEffect(() => {
    const start = text.startsWith(prev.current) ? prev.current.length : 0;
    prev.current = text;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      return;
    }
    let n = start;
    setShown(text.slice(0, n));
    const id = window.setInterval(() => {
      n = Math.min(text.length, n + 3);
      setShown(text.slice(0, n));
      if (n >= text.length) window.clearInterval(id);
    }, 12);
    return () => window.clearInterval(id);
  }, [text]);
  return <span className={d.instrText}>{shown}</span>;
}

function Toggle({ label, sub, on, onChange }: { label: string; sub: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className={d.setRow}>
      <span>
        <span className={d.setLabel}>{label}</span>
        <span className={d.setSub}>{sub}</span>
      </span>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className={d.switch} onClick={() => onChange(!on)}>
        <span />
      </button>
    </div>
  );
}

/* ---------------- 1.5 Usage ---------------- */

const HABITS: { icon: IconName; title: string; why: string }[] = [
  { icon: "newChat", title: "Start a new chat for each new topic", why: "Claude re-reads the whole conversation with every message. A long chat about three topics costs more and gives muddier answers." },
  { icon: "search", title: "Ask about the part you need", why: "“What does section 7 say about termination?” reads far less than “Summarize this 80-page contract” when you only need one clause." },
  { icon: "projects", title: "Don't re-upload the same big file", why: "Put files you use every week in a Project once. Every chat in it can use them." },
  { icon: "gauge", title: "Match the model to the job", why: "Quick rewrites don't need the most capable model. Save it for the hard problems." },
  { icon: "lock", title: "Keep work in your work account", why: "Company documents belong in the Claude account your organization provides, never in a personal AI tool." },
];

export function Usage() {
  const [open, setOpen] = useState(0);
  return (
    <div>
      <Head
        kicker="Make Claude yours"
        title="Five habits that save your usage"
        lede="Usage is measured by how much text Claude reads and writes. Settings → Usage shows where you stand. Click a habit to see why it helps."
      />
      <ul className={d.habits}>
        {HABITS.map((h, n) => (
          <li key={h.title}>
            <button type="button" className={d.habit} aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
              <span className={d.habitIcon}>
                <Icon name={h.icon} size={22} />
              </span>
              <span className={d.habitTitle}>{h.title}</span>
              <Icon name="chevron" className={d.habitChev} />
            </button>
            <AnimatePresence initial={false}>
              {open === n && (
                <motion.p className={d.habitWhy} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }}>
                  {h.why}
                </motion.p>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- 1.6 Check yourself ---------------- */

const WHERE: { q: string; a: Region; hint: string }[] = [
  { q: "Start a fresh conversation about a new topic.", a: "new", hint: "Top of the sidebar." },
  { q: "Attach a PDF to your message.", a: "plus", hint: "Inside the message box." },
  { q: "Write instructions Claude reads in every chat.", a: "account", hint: "Settings live behind your name." },
  { q: "Find the dashboard Claude built for you last week.", a: "artifacts", hint: "Everything Claude built, in one list." },
  { q: "Switch to a faster model for a quick rewrite.", a: "model", hint: "Under the message box, on the right." },
  { q: "Open the workspace you use for the monthly report.", a: "projects", hint: "Workspaces for recurring work." },
];

export function WhereCheck() {
  const [n, setN] = useState(0);
  const [score, setScore] = useState(0);
  const [tries, setTries] = useState(0);
  const [mark, setMark] = useState<{ region: Region; ok: boolean } | null>(null);
  const done = n >= WHERE.length;
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const click = (r: Region) => {
    if (done || mark?.ok) return;
    const ok = r === WHERE[n].a;
    setMark({ region: r, ok });
    setTries((t) => t + 1);
    if (ok) {
      if (tries === 0) setScore((s) => s + 1);
      timer.current = window.setTimeout(() => {
        setN((x) => x + 1);
        setMark(null);
        setTries(0);
      }, 900);
    }
  };
  const reset = () => {
    setN(0);
    setScore(0);
    setTries(0);
    setMark(null);
  };

  return (
    <div>
      <Head kicker="Check yourself" title="Where would you click?" lede="Click the spot on the drawing. First-try answers count toward your score." />
      <div className={u.split}>
        <div>
          <AppWindow onRegion={click} mark={mark} label="Drawing of the Claude desktop app: click the right spot" />
          <p className={u.disclaimer}>{DISCLAIMER}</p>
        </div>
        <div className={u.stack}>
          {done ? (
            <div className={u.detail}>
              <span className={u.detailKicker}>Section 1 complete</span>
              <h2 className={u.detailTitle}>
                {score} of {WHERE.length} on the first try
              </h2>
              <p>{score === WHERE.length ? "You know your way around. On to prompts." : "You'll find these quickly with a little use. Go round again, or move on to prompts."}</p>
              <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={reset}>
                <Icon name="refresh" /> Try again
              </button>
            </div>
          ) : (
            <div className={u.detail}>
              <span className={u.detailKicker}>
                Question {n + 1} of {WHERE.length} · score {score}
              </span>
              <h2 className={u.detailTitle}>{WHERE[n].q}</h2>
              <p className={u.feedback} aria-live="polite">
                {mark?.ok && <span className={u.ok}>Right.</span>}
                {mark && !mark.ok && (
                  <>
                    <span className={u.bad}>Not there.</span> Hint: {WHERE[n].hint}
                  </>
                )}
              </p>
            </div>
          )}
          <div className={d.progressDots}>
            {WHERE.map((w, i) => (
              <span key={w.q} data-state={i < n ? "done" : i === n ? "now" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

