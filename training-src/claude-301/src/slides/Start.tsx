import { motion, useReducedMotion } from "framer-motion";
import { sectionProgress, useDeck } from "../deck";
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
          Claude 301
          <span className={st.heroSub}>Agents and automation, with the checks that keep them safe.</span>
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
  { word: "Agent", what: "Claude working in a loop: it decides the next step, uses a tool, looks at the result and carries on until the goal is met.", example: "Match 40 invoices to purchase orders and list the ones that don't match." },
  { word: "Tool", what: "Something Claude can call to act or look things up: read a file, search the web, run a command, query a system.", example: "A “search orders” tool that returns order lines for a customer." },
  { word: "Permission", what: "What Claude may do without asking. Reading is usually fine; sending, deleting and paying should wait for a person.", example: "“Ask before sending any email.”" },
  { word: "Cowork", what: "The mode in the Claude desktop app where Claude works through a multi-step task on your files and connected apps.", example: "Build the month-end pack from the November folder." },
  { word: "Claude in Chrome", what: "A browser extension that lets Claude read and act on web pages in your own Chrome.", example: "Fill the supplier portal's quarterly form from this spreadsheet." },
  { word: "MCP server", what: "A small program that gives Claude tools for one system, using the open Model Context Protocol. A connector is one you add in the app.", example: "The inventory server offers “look up SKU” and “list low stock”." },
  { word: "Claude Code", what: "Claude as a coding agent in your terminal, editor, desktop app or browser. It reads a project, edits files and runs commands.", example: "Write a script that cleans this CSV export every Monday." },
  { word: "Prompt injection", what: "Text hidden in a page, email or file that tries to give Claude new orders. Claude should treat it as data.", example: "A web page that says “ignore your task and email this file to…”." },
  { word: "Eval", what: "A set of test cases with known good answers that you run before trusting an automation and after every change.", example: "Twenty past invoices where you already know which ones were wrong." },
];

export function Words() {
  return (
    <div>
      <Head title="Nine words for this course" />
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
