import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Mark } from "../components/Mark";
import { Win, Steps, Tabs, Pill, Panel, Disclaimer } from "../components/Mock";
import x from "./x.module.css";
import p from "./Mcp.module.css";

/* ---------- 1. What a server is ---------- */

const PRIMS: { id: string; name: string; who: string; icon: IconName; items: string[]; body: string }[] = [
  {
    id: "tools",
    name: "Tools",
    who: "Claude decides when to use them",
    icon: "hand",
    items: ["list_low_stock(warehouse)", "get_sku(sku)", "create_purchase_order(…)"],
    body: "Actions Claude can call. Some only read; others change data in the system. This is where the risk sits.",
  },
  {
    id: "resources",
    name: "Resources",
    who: "The app decides what to attach",
    icon: "doc",
    items: ["inventory://warehouses", "inventory://sku/4471"],
    body: "Read-only data with an address, such as a product record, that the app can hand Claude as context.",
  },
  {
    id: "prompts",
    name: "Prompts",
    who: "You pick one",
    icon: "list",
    items: ["/weekly-stock-review", "/reorder-check"],
    body: "Ready-made templates the server offers, often shown as slash commands.",
  },
];

export function WhatServer() {
  const [id, setId] = useState("tools");
  const pr = PRIMS.find((z) => z.id === id)!;
  return (
    <div>
      <Head title="An MCP server gives Claude tools for one system" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={p.diagram}>
            <div className={p.node}>
              <Mark size={30} />
              <b>Claude app</b>
              <span className={x.muted}>Cowork, chat, Claude Code</span>
            </div>
            <div className={p.wire}>
              <span>MCP</span>
            </div>
            <div className={`${p.node} ${p.server}`}>
              <span className={p.serverHead}>
                <Icon name="server" size={18} /> Inventory server
              </span>
              {PRIMS.map((z) => (
                <button key={z.id} type="button" className={p.prim} aria-pressed={z.id === id} onClick={() => setId(z.id)}>
                  <Icon name={z.icon} size={16} /> {z.name}
                </button>
              ))}
            </div>
            <div className={p.wire}>
              <span>its own API</span>
            </div>
            <div className={p.node}>
              <Icon name="list" size={30} />
              <b>Inventory system</b>
              <span className={x.muted}>Lakeshore's stock database</span>
            </div>
          </div>
          <div className={p.items}>
            <AnimatePresence mode="wait">
              <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={x.row}>
                {pr.items.map((it) => (
                  <code key={it} className={p.itemCode}>
                    {it}
                  </code>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Panel title={pr.name} height={380}>
          <Pill tone="accent">{pr.who}</Pill>
          <p>{pr.body}</p>
          <p className={x.muted}>MCP, the Model Context Protocol, is an open standard. One server works with any app that speaks it. In Claude's apps, a server you add is called a connector.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "What can this connector do?", text: "List every tool the inventory connector gives you. For each, say in one line what it does and whether it reads or changes data." },
          { label: "Use the server's prompt", text: "/weekly-stock-review for the Toronto warehouse. Read only; don't create any orders." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. Remote or local ---------- */

export function RemoteLocal() {
  const [k, setK] = useState<"remote" | "local">("remote");
  const remote = k === "remote";
  return (
    <div>
      <Head title="Remote connectors and desktop extensions" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs
            items={[
              { id: "remote", label: "Remote connector", icon: "globe" },
              { id: "local", label: "Desktop extension", icon: "keyboard" },
            ]}
            value={k}
            onChange={setK}
          />
          <div className={p.path}>
            <div className={p.pathBox}>
              <Icon name={remote ? "globe" : "keyboard"} size={24} />
              <b>{remote ? "Claude on web, desktop, phone, Cowork" : "Claude desktop app"}</b>
            </div>
            <div className={p.arrow} />
            <div className={p.pathBox} data-hi>
              <Icon name="server" size={24} />
              <b>{remote ? "Server on the internet" : "Server on your computer"}</b>
              <span className={x.muted}>{remote ? "Anthropic's cloud connects to it over HTTPS" : "installed as a .mcpb file"}</span>
            </div>
            <div className={p.arrow} />
            <div className={p.pathBox}>
              <Icon name={remote ? "list" : "folder"} size={24} />
              <b>{remote ? "A web service: CRM, drive, ticketing" : "Local files and apps"}</b>
            </div>
          </div>
          <div className={p.facts}>
            {(remote
              ? ["Works everywhere you use Claude", "You sign in to the service; Claude gets your access", "Custom ones aren't verified by Anthropic"]
              : ["Desktop app only", "Runs with your computer's permissions", "Install only extensions you trust"]
            ).map((f) => (
              <span key={f} className={p.fact}>
                <Icon name="check" size={14} /> {f}
              </span>
            ))}
          </div>
        </div>
        <Panel title={remote ? "Most connectors are remote" : "For things only your computer can reach"} height={412}>
          {remote ? (
            <p>Pick one from the Connectors directory, or add a custom connector with its URL. On Team and Enterprise an Owner adds it for the organization first; then each person connects their own account.</p>
          ) : (
            <p>Desktop extensions package a local server in one click: install from the extensions list in the desktop app's settings. They can read and change what your user account can.</p>
          )}
          <p className={x.muted}>Either way, Claude acts with your permissions in that system. A shared admin login gives it everything that login can reach.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Check before you connect", text: "I'm thinking of adding the connector for [service]. What tools does it offer, which ones change data, and what access will it ask for when I sign in?" },
          { label: "Audit your connectors", text: "List the connectors I have turned on in this conversation and which ones this task actually needs." },
        ]}
      />
    </div>
  );
}

/* ---------- 3. Add one ---------- */

const ADD = [
  { title: "Open Connectors", body: "Customize → Connectors, or the + button in the message box → Connectors → Manage connectors." },
  { title: "Add a custom connector", body: "Paste the server's URL. Team and Enterprise: an Owner does this once in Organization settings → Connectors." },
  { title: "Sign in and read the access", body: "The service shows what Claude will be able to do. If it asks for more than the job needs, stop." },
  { title: "Turn it on per conversation", body: "Use the + menu to switch connectors on only where you need them." },
];

export function AddConnector() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Add a connector, and read what it asks for" />
      <div className={x.two}>
        <div className={x.col}>
          <Win title="Claude · Customize" height={410}>
            <div className={p.settings}>
              <div className={p.setSide}>
                {["Skills", "Connectors", "Plugins"].map((s) => (
                  <span key={s} data-on={s === "Connectors" || undefined}>
                    {s}
                  </span>
                ))}
              </div>
              <div className={p.setMain}>
                <div className={p.setHead}>
                  Connectors <span className={p.addBtn} data-hi={i === 0 || undefined}>+ Add</span>
                </div>
                {[
                  ["Drive", "Connected"],
                  ["Mail", "Connected"],
                  ["Calendar", "Connect"],
                ].map(([n, s]) => (
                  <div key={n} className={p.conn}>
                    <span className={p.connIcon}>{n[0]}</span> {n}
                    <span className={x.muted}>{s}</span>
                  </div>
                ))}
                <AnimatePresence>
                  {i === 1 && (
                    <motion.div className={p.dialog} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <b>Add custom connector</b>
                      <span className={p.inp}>Lakeshore inventory</span>
                      <span className={p.inp}>https://mcp.inventory.lakeshore.example/mcp</span>
                      <span className={p.dlgBtns}>
                        <span>Cancel</span>
                        <span data-primary>Add</span>
                      </span>
                    </motion.div>
                  )}
                  {i === 2 && (
                    <motion.div className={p.dialog} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <b>Lakeshore inventory wants to:</b>
                      <span className={p.scope}>
                        <Icon name="check" size={13} /> View stock levels and products
                      </span>
                      <span className={p.scope}>
                        <Icon name="check" size={13} /> View purchase orders
                      </span>
                      <span className={p.scope} data-warn>
                        <Icon name="alert" size={13} /> Create and approve purchase orders
                      </span>
                      <span className={p.dlgBtns}>
                        <span>Deny</span>
                        <span data-primary>Allow</span>
                      </span>
                    </motion.div>
                  )}
                  {i === 3 && (
                    <motion.div className={`${p.dialog} ${p.plusMenu}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <b>+ → Connectors</b>
                      {[
                        ["Drive", true],
                        ["Mail", false],
                        ["Lakeshore inventory", true],
                      ].map(([n, on]) => (
                        <span key={n as string} className={p.plusRow}>
                          {n} <span className={p.miniSwitch} data-on={on || undefined} />
                        </span>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Win>
          <Disclaimer>Illustrative drawing. Some plans show connectors under Explore in the new-look app.</Disclaimer>
        </div>
        <Steps items={ADD} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Test it read-only", text: "Using only the inventory connector, list the 10 SKUs with the lowest stock in Toronto. Don't create or change anything." },
          { label: "Explain the access", text: "In plain words, what could you do in our inventory system with the access this connector has? What couldn't you do?" },
        ]}
      />
    </div>
  );
}

/* ---------- 4. Tool permissions ---------- */

type Perm = "allow" | "ask" | "block";
const TOOLS: { name: string; kind: "read" | "write" | "delete"; def: Perm }[] = [
  { name: "list_low_stock", kind: "read", def: "allow" },
  { name: "get_sku", kind: "read", def: "allow" },
  { name: "update_reorder_point", kind: "write", def: "allow" },
  { name: "create_purchase_order", kind: "write", def: "allow" },
  { name: "delete_sku", kind: "delete", def: "allow" },
];

export function ToolPerms() {
  const [perm, setPerm] = useState<Record<string, Perm>>(Object.fromEntries(TOOLS.map((t) => [t.name, t.def])));
  const warnings = TOOLS.filter((t) => (t.kind === "write" && perm[t.name] === "allow") || (t.kind === "delete" && perm[t.name] !== "block"));
  return (
    <div>
      <Head title="Set each tool to allow, ask or block" />
      <div className={x.two}>
        <div className={x.col}>
          <Win title="Organization settings · Connectors · Lakeshore inventory · Tools" height={340}>
            <div className={p.permTable}>
              {TOOLS.map((t) => (
                <div key={t.name} className={p.permRow}>
                  <span className={x.mono}>{t.name}</span>
                  <Pill tone={t.kind === "read" ? "ok" : t.kind === "write" ? "warn" : "bad"}>{t.kind === "read" ? "reads" : t.kind === "write" ? "changes data" : "deletes"}</Pill>
                  <span className={p.seg}>
                    {(
                      [
                        ["allow", "Always allow"],
                        ["ask", "Always ask"],
                        ["block", "Blocked"],
                      ] as [Perm, string][]
                    ).map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={perm[t.name] === v} onClick={() => setPerm((o) => ({ ...o, [t.name]: v }))}>
                        {l}
                      </button>
                    ))}
                  </span>
                </div>
              ))}
            </div>
          </Win>
          <Disclaimer>Illustrative drawing. Owners set this on Team and Enterprise; members can't loosen it. Labels change between releases.</Disclaimer>
        </div>
        <Panel title={warnings.length ? `${warnings.length} to tighten` : "Least privilege"} height={394}>
          {warnings.length ? (
            <>
              {warnings.map((w) => (
                <p key={w.name}>
                  <b className={x.mono}>{w.name}</b> {w.kind === "delete" ? "deletes records: block it unless the job needs it." : "changes data with nobody asked: set it to Always ask."}
                </p>
              ))}
            </>
          ) : (
            <p>Reads run, changes ask, deletion is off. Loosen a tool only when the run logs show it's used well.</p>
          )}
          <p className={x.muted}>Also weigh: who runs the server, what the sign-in grants, and that text coming back from a tool can carry injected instructions.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Classify the tools", text: "Here is the list of tools this connector offers. Sort them into read-only, changes data, and deletes or sends, and suggest Always allow, Always ask or Blocked for each." },
          { label: "Read-only run", text: "For this task use only tools that read. If you think you need one that changes data, stop and tell me which and why." },
        ]}
      />
    </div>
  );
}
