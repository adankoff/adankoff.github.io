import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Win } from "../components/Win";
import { Mark } from "../components/Mark";
import { Reply, Thread, You } from "../components/Chat";
import u from "./slides.module.css";
import t from "./t.module.css";
import c from "./Connectors.module.css";

/* ---------------- 3.1 What a connector reaches ---------------- */

const TOOLS: { id: string; icon: IconName; name: string; reads: string; does: string; desk: string }[] = [
  { id: "drive", icon: "folder", name: "Shared drive", reads: "Folders and documents you can open", does: "Search and read files", desk: "Answer from the contracts folder without uploading each contract." },
  { id: "mail", icon: "mail", name: "Email", reads: "Your mailbox", does: "Search, read, draft replies", desk: "Find the vendor's last message about a late load." },
  { id: "cal", icon: "calendar", name: "Calendar", reads: "Your calendar and ones shared with you", does: "Find times, list meetings", desk: "List next week's vendor review meetings." },
  { id: "chat", icon: "chat", name: "Team chat", reads: "Channels you're in", does: "Search, summarize, draft posts", desk: "Summarize the #dock-schedule channel each morning." },
  { id: "crm", icon: "users", name: "CRM", reads: "Accounts and contacts you can see", does: "Look up records, add notes", desk: "Pull the vendor's account owner and open issues." },
  { id: "tickets", icon: "flag", name: "Ticketing", reads: "Tickets in your queues", does: "Search, create, update tickets", desk: "Open a ticket when a claim is disputed." },
];

export function Reach() {
  const [id, setId] = useState("drive");
  const tool = TOOLS.find((x) => x.id === id)!;
  return (
    <div>
      <Head title="What a connector reaches" />
      <div className={`${u.split} ${t.fixed}`}>
        <div className={c.hub}>
          <div className={c.center}>
            <Mark size={30} />
            <span>Claude</span>
          </div>
          {TOOLS.map((x, i) => {
            const a = (i / TOOLS.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <button
                key={x.id}
                type="button"
                className={c.node}
                aria-pressed={id === x.id}
                onClick={() => setId(x.id)}
                style={{ left: `calc(50% + ${Math.cos(a) * 40}% - 70px)`, top: `calc(50% + ${Math.sin(a) * 38}% - 32px)` }}
              >
                <Icon name={x.icon} size={20} />
                {x.name}
              </button>
            );
          })}
          <svg className={c.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {TOOLS.map((x, i) => {
              const a = (i / TOOLS.length) * Math.PI * 2 - Math.PI / 2;
              return <line key={x.id} x1="50" y1="50" x2={50 + Math.cos(a) * 40} y2={50 + Math.sin(a) * 38} className={id === x.id ? c.lineOn : c.lineOff} />;
            })}
          </svg>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={id} className={t.panel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            <h2 className={t.panelTitle}>{tool.name}</h2>
            <dl className={c.facts}>
              <dt>What it can see</dt>
              <dd>{tool.reads}</dd>
              <dt>What it can do</dt>
              <dd>{tool.does}</dd>
              <dt>On the Vendor desk</dt>
              <dd>{tool.desk}</dd>
            </dl>
            <p className={t.small} style={{ marginTop: "auto" }}>
              Each connector is a link to one tool. Turn on the ones a job needs from the + button, under Connectors.
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- 3.2 Same connector, different people ---------------- */

const FOLDERS: { name: string; maya: boolean; ana: boolean }[] = [
  { name: "Vendor contracts", maya: true, ana: true },
  { name: "Rate cards", maya: true, ana: true },
  { name: "Dock logs", maya: true, ana: true },
  { name: "Finance / Vendor payments", maya: true, ana: false },
  { name: "Ops leadership", maya: true, ana: false },
];

export function SameConnector() {
  const [who, setWho] = useState<"maya" | "ana">("ana");
  return (
    <div>
      <Head title="Same connector, different people, different answers" />
      <div className={t.seg} style={{ marginBottom: "var(--s-4)" }}>
        <button type="button" aria-pressed={who === "maya"} onClick={() => setWho("maya")}>
          <span className={t.person}>M</span> Maya, ops lead
        </button>
        <button type="button" aria-pressed={who === "ana"} onClick={() => setWho("ana")}>
          <span className={t.person}>A</span> Ana, dispatcher
        </button>
      </div>
      <div className={`${t.cols2} ${t.fixedS}`}>
        <Win title={`Shared drive, as ${who === "maya" ? "Maya" : "Ana"} sees it`} icon="folder">
          <ul className={c.tree}>
            {FOLDERS.map((f) => {
              const ok = f[who];
              return (
                <li key={f.name} data-off={!ok || undefined}>
                  <Icon name={ok ? "folder" : "lock"} size={16} /> {f.name}
                  {!ok && <span className={t.small}>no access</span>}
                </li>
              );
            })}
          </ul>
        </Win>
        <Thread title="Same question, through the same connector">
          <You>What did we pay Harbor Fleet last quarter?</You>
          <Reply version={who}>
            {who === "maya" ? (
              <p>$48,210 across 11 invoices (Finance / Vendor payments / Q3 Harbor Fleet.xlsx). Two were paid late.</p>
            ) : (
              <p>I couldn't find payment records in the folders you can open. Finance or Maya would have them.</p>
            )}
          </Reply>
        </Thread>
      </div>
      <p className={u.disclaimer}>A connector signs in as you. Claude sees only what your own account can open, so a shared Project or Skill can give two people different answers.</p>
    </div>
  );
}

/* ---------------- 3.3 Reading versus acting ---------------- */

const ACTIONS: { id: string; name: string; kind: "read" | "write"; setting: string }[] = [
  { id: "search", name: "Search messages", kind: "read", setting: "Always allow" },
  { id: "read", name: "Read a message", kind: "read", setting: "Always allow" },
  { id: "draft", name: "Create a draft", kind: "write", setting: "Needs approval" },
  { id: "send", name: "Send a message", kind: "write", setting: "Needs approval" },
  { id: "delete", name: "Delete a message", kind: "write", setting: "Blocked" },
];

export function ReadAct() {
  const [asked, setAsked] = useState<"none" | "pending" | "allowed" | "denied">("pending");
  return (
    <div>
      <Head title="Let it read; make it ask before it acts" />
      <div className={`${t.cols2} ${t.fixed}`}>
        <Win title="Email connector · tool permissions" icon="mail" foot="Illustrative drawing. Your admin may set some of these for everyone.">
          <table className={t.tbl}>
            <thead>
              <tr>
                <th>Tool</th>
                <th>Kind</th>
                <th>Setting</th>
              </tr>
            </thead>
            <tbody>
              {ACTIONS.map((a) => (
                <tr key={a.id} data-pick={a.id === "send" || undefined}>
                  <td>{a.name}</td>
                  <td>
                    <span className={t.tag} data-tone={a.kind === "write" ? "accent" : undefined}>
                      {a.kind === "read" ? "Reads" : "Changes something"}
                    </span>
                  </td>
                  <td>{a.setting}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className={t.small} style={{ marginTop: "var(--s-4)" }}>
            Let Claude read freely. Ask it to stop and check with you before anything that sends, changes or deletes.
          </p>
        </Win>
        <div className={t.col}>
          <Thread title="Vendor desk">
            <You>Send Northgate the credit claim we drafted.</You>
            <Reply version="ask">
              <div className={c.approve} data-state={asked}>
                <span className={t.optTitle}>
                  <Icon name="mail" size={14} /> Claude wants to use <b>Send a message</b>
                </span>
                <span className={t.small}>To: claims@northgate.example · “Credit claim, October late loads”</span>
                {asked === "pending" ? (
                  <span className={c.approveRow}>
                    <button type="button" className={t.mbtn} data-primary aria-pressed={false} onClick={() => setAsked("allowed")}>
                      Allow once
                    </button>
                    <button type="button" className={t.mbtn} aria-pressed={false} onClick={() => setAsked("denied")}>
                      Deny
                    </button>
                  </span>
                ) : (
                  <span className={c.approveRow}>
                    <span className={t.tag} data-tone={asked === "allowed" ? "ok" : "bad"}>
                      {asked === "allowed" ? "Sent after you allowed it" : "Not sent. The draft stays in your mailbox."}
                    </span>
                    <button type="button" className={t.mbtn} onClick={() => setAsked("pending")}>
                      <Icon name="refresh" size={14} /> Reset
                    </button>
                  </span>
                )}
              </div>
            </Reply>
          </Thread>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3.4 Pick the connectors a job needs ---------------- */

const PICK: { id: string; icon: IconName; name: string; adds: string; risk: string; need: boolean }[] = [
  { id: "drive", icon: "folder", name: "Shared drive", adds: "Contracts and rate cards, always the current copy.", risk: "Reads any folder the person can open.", need: true },
  { id: "mail", icon: "mail", name: "Email", adds: "Finds the vendor's messages about a late load.", risk: "Could send mail. Set Send to Needs approval.", need: true },
  { id: "tickets", icon: "flag", name: "Ticketing", adds: "Opens a ticket when a claim is disputed.", risk: "Creates tickets other teams see.", need: false },
  { id: "cal", icon: "calendar", name: "Calendar", adds: "Little for this job.", risk: "Exposes everyone's meetings for no gain.", need: false },
  { id: "crm", icon: "users", name: "CRM", adds: "Customer accounts. This job is about vendors.", risk: "Customer data the job doesn't need.", need: false },
];

export function PickConnectors() {
  const [on, setOn] = useState<string[]>(["drive", "mail", "crm"]);
  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const extra = PICK.filter((x) => on.includes(x.id) && !x.need);
  const missing = PICK.filter((x) => !on.includes(x.id) && x.need);
  return (
    <div>
      <Head title="Turn on only what the job needs" />
      <div className={`${u.split} ${t.fixedS}`}>
        <div className={t.col}>
          <span className={t.label}>Job: monthly late-delivery credit claims</span>
          {PICK.map((x) => (
            <button key={x.id} type="button" className={c.pick} aria-pressed={on.includes(x.id)} onClick={() => toggle(x.id)}>
              <span className={c.switch} />
              <Icon name={x.icon} size={18} />
              <span style={{ flex: 1 }}>
                <span className={t.optTitle}>{x.name}</span>
                <span className={t.optBody}>{on.includes(x.id) ? x.risk : x.adds}</span>
              </span>
            </button>
          ))}
        </div>
        <div className={t.panel} aria-live="polite">
          <span className={u.detailKicker}>{on.length} connectors on</span>
          <h2 className={t.panelTitle}>{missing.length ? `Missing: ${missing.map((m) => m.name).join(", ")}` : extra.length ? `More than the job needs` : "Just what the job needs"}</h2>
          <p>
            {missing.length
              ? "The claim needs the contracts and the vendor's emails."
              : extra.length
                ? `${extra.map((m) => m.name).join(" and ")} add${extra.length === 1 ? "s" : ""} data Claude can read and nothing the claim uses.`
                : "Contracts from the drive, the vendor's messages from email. Ticketing can wait until disputes are common."}
          </p>
          <p className={t.small} style={{ marginTop: "auto" }}>
            On Team and Enterprise plans, owners decide which connectors the organization can use. Each person then signs in to them with their own account.
          </p>
        </div>
      </div>
      <TryIt
        items={[
          {
            label: "Before you connect",
            text: "Here's a task my team repeats: [task]. Which connectors would you need to do it, what would each one let you read or change, and which could I leave off?",
          },
        ]}
      />
    </div>
  );
}
