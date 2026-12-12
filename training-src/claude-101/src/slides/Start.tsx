import { motion, useReducedMotion } from "framer-motion";
import { sectionProgress, useDeck } from "../deck";
import { BRAND } from "../sections";
import { Head } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Mark } from "../components/Mark";
import u from "./slides.module.css";
import st from "./Start.module.css";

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
          Claude 101
          <span className={st.heroSub}>{(BRAND as { tagline?: string }).tagline ?? "Work with Claude, from your first prompt to your first Artifact."}</span>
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
              <button type="button" className={st.card} onClick={() => goTo(first)} data-soon={sec.soon || undefined}>
                <span className={st.cardNum}>{sec.num}</span>
                <span className={st.cardTitle}>{sec.title}</span>
                <span className={st.cardBlurb}>{sec.blurb}</span>
                <span className={st.cardFoot}>
                  {sec.soon ? (
                    <span className={st.soon}>Coming soon</span>
                  ) : (
                    <>
                      <span className={st.bar}>
                        <span style={{ width: `${(p.done / p.total) * 100}%` }} />
                      </span>
                      <span>{p.complete ? "Done" : `${p.total} slides`}</span>
                    </>
                  )}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

const WORDS: { word: string; what: string; example: string }[] = [
  { word: "Prompt", what: "What you type to Claude: the request, plus anything it needs to do it well.", example: "“Summarize this vendor contract in five bullets.”" },
  { word: "Context", what: "The background Claude needs: your goal, your role, the documents and what a good answer looks like.", example: "“I'm in procurement, renewing this contract. List the dates and cite the clauses.”" },
  { word: "Model", what: "The version of Claude that answers. Faster ones for quick jobs, more capable ones for hard problems.", example: "A fast model to fix spelling, the most capable one to compare three years of budgets." },
  { word: "Chat", what: "One conversation, where you ask, draft and refine. Start a new one when you change topics.", example: "A chat to draft this week's email to suppliers." },
  { word: "Project", what: "A home for related chats, with the files and instructions you want every time.", example: "A Project for monthly reporting, with the template and last month's report inside." },
  { word: "Skill", what: "A saved set of steps Claude follows, so a task comes out the same way for everyone.", example: "A “vendor renewal check” Skill the whole team runs." },
  { word: "Artifact", what: "Something Claude builds beside the chat that you can use, change and share.", example: "A tracker for this quarter's vendor renewals." },
  { word: "Connector", what: "An approved link to another tool, such as email, calendar or file storage. It keeps the access you already have.", example: "“Find last week's meeting notes in our shared drive.”" },
  { word: "Hallucination", what: "A confident answer that is made up: a date, a number or a source that isn't real.", example: "A contract clause Claude quotes that isn't in the file. Ask it to cite the page." },
];

export function Words() {
  return (
    <div>
      <Head title="Nine words you'll hear all day" />
      <ol className={st.words}>
        {WORDS.map((w, i) => (
          <li key={w.word} className={st.wordCard}>
            <span className={st.wordNum}>{i + 1}</span>
            <span className={st.word}>{w.word}</span>
            <span className={st.wordWhat}>{w.what}</span>
            <span className={st.example}>{w.example}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
