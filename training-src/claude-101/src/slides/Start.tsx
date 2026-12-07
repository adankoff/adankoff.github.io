import { useState } from "react";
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
          Claude 101
          <span className={st.heroSub}>Work with Claude, from your first prompt to your first Artifact.</span>
        </h1>
        <p className={st.heroLede}>
          Five short sections. Every slide has something to click, and every prompt has a Copy button so you can try it in Claude straight away.
        </p>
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
      <p className={u.disclaimer}>
        Your progress is saved in this browser only. App screens are drawings, so your version of Claude may look slightly different.
      </p>
    </div>
  );
}

const WORDS: { word: string; tag: string; what: string; example: string }[] = [
  { word: "Chat", tag: "The conversation", what: "Where you ask, analyze, draft and refine. Start a new chat when you change topics.", example: "“Summarize this vendor contract in five bullets.”" },
  { word: "Project", tag: "The workspace", what: "A home for related chats, reference files and instructions you want every time for recurring work.", example: "A Project for monthly reporting, with last month's report and the template inside." },
  { word: "Skill", tag: "The repeatable method", what: "A saved set of steps Claude follows so a task comes out the same way every time, for everyone.", example: "A “weekly status report” Skill your whole team runs." },
  { word: "Artifact", tag: "The usable output", what: "Something Claude builds beside the chat that you can view, change and share: a document, table, chart or small app.", example: "An interactive tracker for this quarter's vendor renewals." },
  { word: "Connector", tag: "The data connection", what: "An approved link to another tool, such as your email, calendar or file storage. It respects the access you already have.", example: "Find last week's meeting notes in your shared drive." },
  { word: "Context", tag: "What makes answers relevant", what: "The background Claude needs: your goal, your role, the documents, the constraints and what a good answer looks like.", example: "“I'm in procurement, renewing this contract. List the dates and cite the clauses.”" },
];

export function Words() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const flip = (w: string) =>
    setFlipped((prev) => {
      const n = new Set(prev);
      if (n.has(w)) n.delete(w);
      else n.add(w);
      return n;
    });
  return (
    <div>
      <Head kicker="Before we start" title="Six words you'll hear all day" lede="Click a card to see an example. You'll meet each of these again later in the course." />
      <div className={st.words}>
        {WORDS.map((w, i) => {
          const on = flipped.has(w.word);
          return (
            <button key={w.word} type="button" className={st.flip} onClick={() => flip(w.word)} aria-pressed={on}>
              <motion.span className={st.flipInner} animate={{ rotateY: on ? 180 : 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>
                <span className={st.face}>
                  <span className={st.wordNum}>{i + 1}</span>
                  <span className={st.wordTag}>{w.tag}</span>
                  <span className={st.word}>{w.word}</span>
                  <span className={st.wordWhat}>{w.what}</span>
                  <span className={st.flipHint}>Example →</span>
                </span>
                <span className={`${st.face} ${st.back}`}>
                  <span className={st.wordTag}>Example</span>
                  <span className={st.wordBackTitle}>{w.word}</span>
                  <span className={st.example}>{w.example}</span>
                  <span className={st.flipHint}>← Back</span>
                </span>
              </motion.span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
