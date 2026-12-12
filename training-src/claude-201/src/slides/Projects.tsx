import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, Prompt, TryIt } from "../components/Kit";
import { Icon } from "../components/Icon";
import { Win } from "../components/Win";
import { Reply, Thread, You } from "../components/Chat";
import u from "./slides.module.css";
import t from "./t.module.css";
import p from "./Projects.module.css";

/* ---------------- 2.1 My Project, our Project ---------------- */

const MODES = {
  mine: {
    name: "Vendor stuff",
    instructions: "Keep it short. You know the vendors.",
    files: ["My notes on Brightline.docx", "Rates (old?).xlsx", "Draft email to Harbor.docx"],
    people: ["M"],
    owner: "Only Maya",
  },
  team: {
    name: "Vendor desk",
    instructions: "For Lakeshore's ops team answering vendor questions. Use only the files here, quote the clause and file name, and send contract changes to the ops lead.",
    files: ["Brightline agreement 2025.pdf", "Rate cards Nov 2026.xlsx", "Vendor policy v4.pdf", "Answered questions.md"],
    people: ["M", "T", "A", "L", "J"],
    owner: "Owner: Maya · backup: Tom",
  },
};

export function OurProject() {
  const [mode, setMode] = useState<"mine" | "team">("team");
  const m = MODES[mode];
  return (
    <div>
      <Head title="From my Project to our Project" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={mode === "mine"} onClick={() => setMode("mine")}>
          <Icon name="user" size={15} /> Personal
        </button>
        <button type="button" aria-pressed={mode === "team"} onClick={() => setMode("team")}>
          <Icon name="users" size={15} /> Shared with the team
        </button>
      </div>
      <Win title={`Projects / ${m.name}`} icon="projects" className={p.projWin}>
        <div className={p.proj}>
          <div className={p.projMain}>
            <h2 className={p.projName}>{m.name}</h2>
            <div className={p.composer}>Ask about a vendor…</div>
            <div className={p.people}>
              {m.people.map((x, i) => (
                <span key={x + i} className={t.person}>
                  {x}
                </span>
              ))}
              <span className={t.small}>{m.owner}</span>
            </div>
          </div>
          <div className={p.projSide}>
            <div className={p.box} data-changed={mode === "team" || undefined}>
              <span className={t.label}>Instructions</span>
              <p>{m.instructions}</p>
            </div>
            <div className={p.box} data-changed={mode === "team" || undefined}>
              <span className={t.label}>Project knowledge</span>
              {m.files.map((f) => (
                <span key={f} className={p.fileRow}>
                  <Icon name="doc" size={14} /> {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Win>
      <div className={t.cols3} style={{ marginTop: "var(--s-4)" }}>
        {[
          ["Instructions", "Written for someone who has never met you."],
          ["Knowledge", "Only signed, current documents everyone may see."],
          ["People", "A named owner, and a backup when they're away."],
        ].map(([a, b]) => (
          <div key={a} className={t.side} data-on={mode === "team" || undefined}>
            <span className={t.optTitle}>{a}</span>
            <span className={t.small}>{b}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- 2.2 Instructions for a team ---------------- */

const BEFORE = "Keep it short. You know the vendors.";
const AFTER =
  "[[ctx:This Project is for Lakeshore's operations team answering vendor questions.]] [[src:Use only the contracts, rate cards and vendor policy in this Project.]] [[out:Answer in five lines or fewer, and quote the clause and file name.]] [[chk:If the files don't answer it, say so. If a question is about changing a contract, a dispute or a payment, don't answer it: say it needs the ops lead.]]";

const PARTS: { id: string; label: string; why: string }[] = [
  { id: "ctx", label: "Who it's for", why: "A new buyer gets the same answer the ops lead would." },
  { id: "src", label: "What to trust", why: "Stops Claude filling gaps from general knowledge." },
  { id: "out", label: "Answer format", why: "Short answers with the clause, so people can check them." },
  { id: "chk", label: "Hand-back", why: "Names the questions Claude passes to a person." },
];

export function TeamInstructions() {
  const [after, setAfter] = useState(true);
  return (
    <div>
      <Head title="Instructions written for a team" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={!after} onClick={() => setAfter(false)}>
          Written for me
        </button>
        <button type="button" aria-pressed={after} onClick={() => setAfter(true)}>
          Written for the team
        </button>
      </div>
      <div className={`${u.split} ${t.fixedS}`}>
        <div className={t.col}>
          <Prompt text={after ? AFTER : BEFORE} label="Project instructions" />
          <Thread title="Ana asks, in the Project">
            <You>Can we skip Brightline's 4% increase this year?</You>
            <Reply version={after ? "a" : "b"}>
              {after ? (
                <p>That's a contract change, so it needs Maya (ops lead). For reference: increases are capped at 4% a year (§5.2, Brightline agreement 2025.pdf).</p>
              ) : (
                <p>Probably. Vendors often accept a skipped increase if you ask before the review date.</p>
              )}
            </Reply>
          </Thread>
        </div>
        <div className={t.col}>
          {PARTS.map((x) => (
            <div key={x.id} className={p.part} data-part={x.id} data-off={!after || undefined}>
              <span className={t.optTitle}>{x.label}</span>
              <span className={t.small}>{x.why}</span>
            </div>
          ))}
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Draft team instructions",
            text: "Write Project instructions for my team. Who uses it: [team and roles]. What it's for: [the questions they ask]. Sources to trust: the files in this Project only. Answer format: [length, cite the file]. Questions to hand to a person: [list]. Keep it under 120 words.",
          },
        ]}
      />
    </div>
  );
}

/* ---------------- 2.3 What goes in, what stays out ---------------- */

const FILES: { name: string; inn: boolean; why: string }[] = [
  { name: "Brightline agreement 2025 (signed).pdf", inn: true, why: "The signed contract is the source answers should quote." },
  { name: "Rate cards Nov 2026.xlsx", inn: true, why: "Current rates, dated in the file name so the owner can tell when it's stale." },
  { name: "Vendor policy v4.pdf", inn: true, why: "The rules everyone follows. Replace the old version; don't keep both." },
  { name: "Answered questions.md", inn: true, why: "Past answers the owner has checked. New teammates' questions get the same reply." },
  { name: "Brightline agreement DRAFT v2.docx", inn: false, why: "An unsigned draft. Claude may quote terms that never made it into the contract." },
  { name: "Tom's negotiation notes.docx", inn: false, why: "Personal notes and strategy. Not for the whole team, and not something to answer from." },
  { name: "Buyer performance reviews.xlsx", inn: false, why: "HR material. Everyone in the Project can ask about anything in its files." },
];

export function InOrOut() {
  const [i, setI] = useState(4);
  const f = FILES[i];
  return (
    <div>
      <Head title="What goes in the files, and what stays out" />
      <div className={`${t.cols2} ${t.fixed}`}>
        <div className={t.col}>
          {FILES.map((x, j) => (
            <button key={x.name} type="button" className={t.opt} aria-pressed={i === j} onClick={() => setI(j)}>
              <Icon name="doc" size={16} />
              <span style={{ flex: 1 }}>{x.name}</span>
              {i === j && (
                <span className={t.tag} data-tone={x.inn ? "ok" : "bad"}>
                  {x.inn ? "In" : "Out"}
                </span>
              )}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={t.tag} data-tone={f.inn ? "ok" : "bad"} style={{ alignSelf: "flex-start" }}>
              {f.inn ? "Goes in" : "Stays out"}
            </span>
            <h2 className={t.panelTitle}>{f.name}</h2>
            <p className={t.big}>{f.why}</p>
            <div className={t.callout} style={{ marginTop: "auto" }}>
              <Icon name="eye" size={16} />
              <span>The test: would you hand this file to every person in the Project?</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- 2.4 Who can use it, who can change it ---------------- */

const MEMBERS: { name: string; role: string; perm: "owner" | "edit" | "view"; can: string[]; cant: string[] }[] = [
  {
    name: "Maya Chen",
    role: "Ops lead",
    perm: "owner",
    can: ["Created the Project", "Changes instructions and knowledge", "Decides who has access"],
    cant: [],
  },
  {
    name: "Tom Reyes",
    role: "Senior buyer, backup owner",
    perm: "edit",
    can: ["Chat in the Project", "Change instructions and knowledge", "Add and remove people"],
    cant: [],
  },
  {
    name: "Ana Silva",
    role: "Dispatcher",
    perm: "view",
    can: ["Chat in the Project", "See instructions and knowledge"],
    cant: ["Change instructions or knowledge", "Add or remove people"],
  },
];

const PERM_LABEL = { owner: "Created it", edit: "Can edit", view: "Can view" } as const;

export function WhoCan() {
  const [i, setI] = useState(2);
  const m = MEMBERS[i];
  return (
    <div>
      <Head title="Who can use it, who can change it" />
      <div className={u.split}>
        <Win title="Share “Vendor desk”" icon="users" foot="Illustrative drawing. Your app may differ slightly.">
          <div className={p.invite}>
            <span className={t.input} style={{ flex: 1 }}>
              Add people or groups
            </span>
            <span className={t.mbtn} data-primary>
              Share
            </span>
          </div>
          <div className={p.access}>
            <Icon name="lock" size={14} /> General access: <b>Only people invited</b>
            <span className={t.small} style={{ marginLeft: "auto" }}>
              or Everyone at Lakeshore
            </span>
          </div>
          <div className={t.col} style={{ gap: 6, marginTop: "var(--s-3)" }}>
            {MEMBERS.map((x, j) => (
              <button key={x.name} type="button" className={t.opt} aria-pressed={i === j} onClick={() => setI(j)} style={{ alignItems: "center" }}>
                <span className={t.person}>{x.name[0]}</span>
                <span style={{ flex: 1 }}>
                  <span className={t.optTitle}>{x.name}</span>
                  <span className={t.optBody}>{x.role}</span>
                </span>
                <span className={t.tag} data-tone={x.perm === "view" ? undefined : "accent"}>
                  {PERM_LABEL[x.perm]} {x.perm !== "owner" && <Icon name="chevron" size={12} />}
                </span>
              </button>
            ))}
          </div>
        </Win>
        <AnimatePresence mode="wait">
          <motion.div key={i} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <span className={u.detailKicker}>{PERM_LABEL[m.perm]}</span>
            <h2 className={t.panelTitle}>{m.name}</h2>
            <ul className={t.ticks}>
              {m.can.map((c) => (
                <li key={c}>
                  <Icon name="check" size={16} /> {c}
                </li>
              ))}
              {m.cant.map((c) => (
                <li key={c} className={t.muted}>
                  <Icon name="x" size={16} /> {c}
                </li>
              ))}
            </ul>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Most of the team needs Can view. Can edit also lets someone remove people, so give it to the owner's backup only.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
      <p className={u.disclaimer}>Sharing Projects is a Team and Enterprise feature, and an owner can turn it off. Each person's chats in a shared Project stay private to them.</p>
    </div>
  );
}

/* ---------------- 2.5 Test it with a new teammate's questions ---------------- */

const QS: { q: string; a: string; hand?: boolean }[] = [
  { q: "What's Brightline's notice period?", a: "90 days before the term ends: Nov 30, 2027 (§2.3, Brightline agreement 2025.pdf)." },
  { q: "Who do I call when a Harbor Fleet truck is late?", a: "Their dispatch line, listed in §4.1 of the Harbor Fleet agreement. Log the delay in the dock log too (Vendor policy v4, p. 3)." },
  { q: "What's Northgate's rate for a full pallet to zone 3?", a: "$86 per pallet (Rate cards Nov 2026.xlsx, Northgate tab, row 14)." },
  { q: "Can we skip the Q3 price increase for Cedar Pallet?", a: "That's a contract change, so it needs Maya (ops lead). I can show you the clause: §6.1.", hand: true },
  { q: "Do we have a contract with Lakeview Freight?", a: "Not in this Project's files. Check with Maya before booking them." },
];

export function TestProject() {
  const [n, setN] = useState(3);
  const q = QS[n];
  return (
    <div>
      <Head title="Test it with a new teammate's first questions" />
      <div className={`${u.split} ${t.fixedS}`}>
        <Thread title="Vendor desk · test chat">
          <You key={n}>{q.q}</You>
          <Reply version={n}>
            {q.hand && (
              <span className={t.using}>
                <Icon name="hand" size={14} /> Hands back to a person
              </span>
            )}
            <p>{q.a}</p>
          </Reply>
        </Thread>
        <div className={t.col}>
          {QS.map((x, j) => (
            <button key={x.q} type="button" className={t.opt} aria-pressed={n === j} onClick={() => setN(j)}>
              <span className={t.num}>{j + 1}</span>
              <span style={{ flex: 1 }}>{x.q}</span>
              {x.hand && <Icon name="hand" size={16} />}
            </button>
          ))}
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "In the Project",
            text: "Act as a new buyer on this team. Ask the five questions you'd most likely ask in your first week, then answer each from this Project's files with the clause cited. Mark any you couldn't answer from the files, and any that should go to a person.",
          },
        ]}
      />
    </div>
  );
}

