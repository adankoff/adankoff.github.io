import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { sectionProgress, useDeck } from "../deck";
import { Head } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Mark } from "../components/Mark";
import u from "./slides.module.css";
import st from "./Start.module.css";
import t from "./t.module.css";

export function Welcome() {
  const { sections, seen, goTo, next, lastVisited, slides } = useDeck();
  const resume = lastVisited && slides.find((x) => x.key === lastVisited);
  const reduce = useReducedMotion();
  const course = sections.filter((x) => x.num !== "0");
  return (
    <div>
      <div className={st.hero}>
        <Mark size={44} className={st.heroMark} />
        <h1 className={st.heroTitle}>
          Claude 201
          <span className={st.heroSub}>Build Skills, Projects and tools your team runs without you.</span>
        </h1>
        <div className={st.heroActions}>
          <button type="button" className={u.btn} onClick={next}>
            Start the course <Icon name="arrowRight" />
          </button>
          {resume && resume.index > 1 && (
            <button type="button" className={`${u.btn} ${u.btnGhost}`} onClick={() => goTo(resume.key)}>
              Resume: {resume.title}
            </button>
          )}
        </div>
      </div>

      <ol className={st.cards}>
        {course.map((sec, i) => {
          const p = sectionProgress(sec, seen);
          const first = `${sec.id}/${sec.slides[0].id}`;
          return (
            <motion.li
              key={sec.id}
              initial={{ opacity: 0, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: reduce ? 0 : 0.08 + i * 0.05, duration: 0.3 }}
            >
              <button type="button" className={st.card} onClick={() => goTo(first)}>
                <span className={st.cardNum}>{sec.num}</span>
                <span className={st.cardTitle}>{sec.title}</span>
                <span className={st.cardBlurb}>{sec.blurb}</span>
                <span className={st.cardFoot}>
                  <span className={st.bar}>
                    <span style={{ width: `${(p.done / p.total) * 100}%` }} />
                  </span>
                  <span>{p.complete ? "Done" : `${p.total} slides`}</span>
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

type Word = { word: string; icon: IconName; what: string; example: string };

const RECAP: Word[] = [
  { word: "Project", icon: "projects", what: "A home for related chats, with files and instructions Claude reads every time.", example: "“Vendor desk”: contracts, rate cards and the vendor policy." },
  { word: "Skill", icon: "sparkle", what: "A saved method Claude follows when a request matches its description.", example: "“Late-delivery credit claim”: works out the credit, drafts the email." },
  { word: "Artifact", icon: "artifacts", what: "Something Claude builds beside the chat: a document, a chart or a small app.", example: "A freight cost calculator the dispatchers open from a link." },
  { word: "Connector", icon: "plug", what: "A link from Claude to another tool, using the access your own account already has.", example: "Claude reads the shared drive's contracts folder." },
  { word: "Cowork", icon: "folder", what: "Claude working through a multi-step task on your files, then handing back finished work.", example: "Match 40 invoices to purchase orders and list the exceptions." },
  { word: "Scheduled task", icon: "clock", what: "A prompt Claude runs on its own at a set time.", example: "Every Monday at 7:00, list last week's late deliveries." },
];

const NEW: Word[] = [
  { word: "Owner", icon: "user", what: "The one person who keeps a shared piece working and answers questions about it.", example: "Tom owns the credit-claim Skill; Leo is his backup." },
  { word: "Test case", icon: "check", what: "A sample input with the answer you expect, run before anyone else uses the tool.", example: "A late load caused by our own dock closure: no credit due." },
  { word: "Permission", icon: "lock", what: "Who can view, use or change something you shared.", example: "Buyers can use the Project; only Maya can edit it." },
  { word: "Shared storage", icon: "database", what: "Data an Artifact keeps between visits, seen by everyone who opens it.", example: "The renewal tracker remembers each vendor's status." },
  { word: "Review point", icon: "hand", what: "A step where Claude stops and a person checks before anything goes out.", example: "Claude drafts the claim; the buyer reads it and sends it." },
  { word: "Version", icon: "tag", what: "A dated note of what changed, so people know which copy is current.", example: "v3 · Nov 2026 · added Cedar Pallet rates." },
];

export function Words() {
  const [set, setSet] = useState<"recap" | "new">("recap");
  const words = set === "recap" ? RECAP : NEW;
  return (
    <div>
      <Head title="Twelve words for building" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={set === "recap"} onClick={() => setSet("recap")}>
          From Claude 101
        </button>
        <button type="button" aria-pressed={set === "new"} onClick={() => setSet("new")}>
          New in 201
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.ol key={set} className={st.words} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
          {words.map((w) => (
            <li key={w.word} className={st.wordCard}>
              <span className={st.wordNum}>
                <Icon name={w.icon} size={18} />
              </span>
              <span className={st.word}>{w.word}</span>
              <span className={st.wordWhat}>{w.what}</span>
              <span className={st.example}>{w.example}</span>
            </li>
          ))}
        </motion.ol>
      </AnimatePresence>
    </div>
  );
}
