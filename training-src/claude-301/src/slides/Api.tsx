import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Steps, Panel, Pill } from "../components/Mock";
import x from "./x.module.css";
import api from "./Api.module.css";

/* ---------- 1. App or custom agent ---------- */

const QS = [
  { id: "person", q: "A person starts each run and watches it" },
  { id: "product", q: "It runs inside your own product or system" },
  { id: "trigger", q: "Events trigger it: a new order, a form, a file" },
  { id: "hosted", q: "It runs for hours and you'd rather not host it" },
] as const;

type Ans = Record<(typeof QS)[number]["id"], boolean>;

function pick(a: Ans): { name: string; body: string; tone: "ok" | "accent" } {
  if (a.person && !a.product && !a.trigger) return { name: "Use the apps", body: "Cowork, Claude in Chrome or Claude Code. A schedule covers the regular runs. No code to own.", tone: "ok" };
  if (a.hosted) return { name: "Claude Managed Agents", body: "Anthropic hosts the agent loop and a sandbox; you define the agent, its tools and its environment through the API. In beta.", tone: "accent" };
  if (a.product) return { name: "Agent SDK or the Messages API", body: "The Agent SDK gives you Claude Code's loop, tools and permissions inside your own code. The Messages API gives full control: you write the loop and every tool.", tone: "accent" };
  if (a.trigger) return { name: "Claude Code, headless", body: "Run claude -p from a script, a scheduler or a GitHub Action. The same agent, started by an event instead of a person.", tone: "accent" };
  return { name: "Start in the apps", body: "Prove the task by hand in Cowork or Claude Code first. Build only when the apps get in the way.", tone: "ok" };
}

export function BuildOrUse() {
  const [a, setA] = useState<Ans>({ person: true, product: false, trigger: false, hosted: false });
  const r = pick(a);
  return (
    <div>
      <Head title="When a custom agent beats the app" />
      <div className={x.two}>
        <div className={x.col}>
          <span className={x.label}>Which are true?</span>
          {QS.map((q) => (
            <button key={q.id} type="button" className={x.toggle} aria-pressed={a[q.id]} onClick={() => setA((o) => ({ ...o, [q.id]: !o[q.id] }))}>
              <span className={x.switch} />
              {q.q}
            </button>
          ))}
          <motion.div key={r.name} className={api.result} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
            <Pill tone={r.tone}>Start with</Pill>
            <span className={api.resultName}>{r.name}</span>
            <span>{r.body}</span>
          </motion.div>
        </div>
        <Panel title="Start simple" height={436}>
          <p>Anthropic's advice for builders: use the simplest thing that works. One well-written call beats a workflow; a fixed workflow beats an agent when the steps are known.</p>
          <p className={x.muted}>A custom agent means code to maintain, an API key to protect and usage billed per token. It earns that when it has to run inside your systems, at volume or without a person.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "App or build?", text: "Here is the automation I want: [describe]. Should I run it in Cowork, Claude Code, or build it with the API or Agent SDK? Weigh who starts it, how often, what it touches and who maintains it." },
          { label: "Workflow or agent?", text: "Are the steps of this task fixed and known in advance? If so, write them as a fixed sequence of prompts; if not, explain which decisions need an agent." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. A tool call over the API ---------- */

const CALL: { title: string; body: string; who: "you" | "claude"; code: ReactNode }[] = [
  {
    title: "You send a request with tools",
    body: "The message, plus each tool's name, description and input shape.",
    who: "you",
    code: (
      <>
        <span className={x.k}>model</span>: <span className={x.s}>"claude-opus-5-5"</span>,{"\n"}
        <span className={x.k}>tools</span>: [{"{"}{"\n"}
        {"  "}<span className={x.k}>name</span>: <span className={x.s}>"get_stock"</span>,{"\n"}
        {"  "}<span className={x.k}>description</span>: <span className={x.s}>"Units on hand for a SKU"</span>,{"\n"}
        {"  "}<span className={x.k}>input_schema</span>: {"{"} sku: string {"}"}{"\n"}
        {"}"}],{"\n"}
        <span className={x.k}>messages</span>: [{"{"} role: <span className={x.s}>"user"</span>,{"\n"}
        {"  "}content: <span className={x.s}>"Can we ship 40 of SKU 4471?"</span> {"}"}]
      </>
    ),
  },
  {
    title: "Claude asks for a tool",
    body: "It stops with stop_reason tool_use and the inputs it wants. It hasn't run anything.",
    who: "claude",
    code: (
      <>
        <span className={x.k}>stop_reason</span>: <span className={x.s}>"tool_use"</span>,{"\n"}
        <span className={x.k}>content</span>: [{"{"}{"\n"}
        {"  "}type: <span className={x.s}>"tool_use"</span>,{"\n"}
        {"  "}id: <span className={x.s}>"toolu_01"</span>,{"\n"}
        {"  "}name: <span className={x.s}>"get_stock"</span>,{"\n"}
        {"  "}input: {"{"} sku: <span className={x.s}>"4471"</span> {"}"}{"\n"}
        {"}"}]
      </>
    ),
  },
  {
    title: "Your code runs it",
    body: "You query the stock system and send the result back. This is where you check, limit and log.",
    who: "you",
    code: (
      <>
        <span className={x.c}>// your code, your rules</span>{"\n"}
        <span className={x.k}>const</span> units = <span className={x.k}>await</span> stockDb.get(<span className={x.s}>"4471"</span>);{"\n\n"}
        {"{"} type: <span className={x.s}>"tool_result"</span>,{"\n"}
        {"  "}tool_use_id: <span className={x.s}>"toolu_01"</span>,{"\n"}
        {"  "}content: <span className={x.s}>"36 units, 12 more due Friday"</span> {"}"}
      </>
    ),
  },
  {
    title: "Claude answers, or asks again",
    body: "With the result it either calls another tool or finishes. Repeating this is the agent loop.",
    who: "claude",
    code: (
      <>
        <span className={x.k}>stop_reason</span>: <span className={x.s}>"end_turn"</span>,{"\n"}
        <span className={x.k}>content</span>: [{"{"} type: <span className={x.s}>"text"</span>,{"\n"}
        {"  "}text: <span className={x.s}>"Not today: 36 on hand. Ship 36 now{"\n"}  and 4 after Friday's delivery."</span> {"}"}]
      </>
    ),
  },
];

export function ToolCall() {
  const [i, setI] = useState(0);
  const s = CALL[i];
  return (
    <div>
      <Head title="One tool call, step by step" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={api.lanes}>
            <span className={api.lane} data-on={s.who === "you" || undefined}>
              Your code
            </span>
            <span className={api.laneArrow}>{s.who === "you" ? "→" : "←"}</span>
            <span className={api.lane} data-on={s.who === "claude" || undefined}>
              Claude API
            </span>
          </div>
          <motion.pre key={i} className={x.code} style={{ height: 330 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {s.code}
          </motion.pre>
          <p className={`${x.small} ${x.muted}`} style={{ margin: 0 }}>
            Simplified. Anthropic also runs some tools itself, such as web search, web fetch and code execution.
          </p>
        </div>
        <Steps items={CALL} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Design a tool", text: "I want to give Claude a tool that looks up orders in our system. Write the tool's name, a description that says when to use it and when not to, and its input schema." },
          { label: "Make tools hard to misuse", text: "Review these tool definitions. Where could Claude call them with wrong or ambiguous inputs? Suggest stricter inputs and clearer descriptions." },
        ]}
      />
    </div>
  );
}

/* ---------- 3. Agent SDK ---------- */

const SDK = [
  { id: "prompt", title: "The task", body: "The brief, as you'd give Cowork." },
  { id: "tools", title: "Allowed tools", body: "Built-in tools plus yours. Anything not listed is off." },
  { id: "perm", title: "Permission mode", body: "What happens when an action needs approval. Never skip permissions outside a sandbox." },
  { id: "mcp", title: "MCP servers", body: "The same servers your connectors use." },
  { id: "loop", title: "Stream and log", body: "Every tool call, result, answer and cost. Keep them for audits and evals." },
];

export function AgentSdk() {
  const [i, setI] = useState(0);
  const on = SDK[i].id;
  const L = (id: string, children: ReactNode) => <span className={on === id ? x.codeHi : x.codeDim}>{children}</span>;
  return (
    <div>
      <Head title="The Agent SDK: Claude Code's loop in your own code" />
      <div className={x.two}>
        <div className={x.col}>
          <pre className={x.code} style={{ height: 340, fontSize: 13.5 }}>
            <span className={x.k}>import</span> {"{ query }"} <span className={x.k}>from</span> <span className={x.s}>"@anthropic-ai/claude-agent-sdk"</span>;{"\n\n"}
            <span className={x.k}>for await</span> (<span className={x.k}>const</span> msg <span className={x.k}>of</span> query({"{"}{"\n"}
            {"  "}{L("prompt", <>prompt: <span className={x.s}>"Check new invoices in ./inbox against POs and write a report"</span>,</>)}{"\n"}
            {"  "}options: {"{"}{"\n"}
            {"    "}{L("tools", <>allowedTools: [<span className={x.s}>"Read"</span>, <span className={x.s}>"Glob"</span>, <span className={x.s}>"Write"</span>],</>)}{"\n"}
            {"    "}{L("perm", <>permissionMode: <span className={x.s}>"default"</span>,</>)}{"\n"}
            {"    "}{L("mcp", <>mcpServers: {"{"} inventory: {"{"} type: <span className={x.s}>"http"</span>, url: <span className={x.s}>"https://…"</span> {"}"} {"}"},</>)}{"\n"}
            {"  "}{"}"},{"\n"}
            {"}"})) {"{"}{"\n"}
            {"  "}{L("loop", <>log(msg); <span className={x.c}>// tool calls, results, final answer, cost</span></>)}{"\n"}
            {"}"}
          </pre>
          <p className={`${x.small} ${x.muted}`} style={{ margin: 0 }}>
            Simplified TypeScript; there is a Python version too. Check the current docs for exact option names.
          </p>
        </div>
        <Steps items={SDK} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Sketch the agent", text: "Using the Claude Agent SDK, sketch an agent for this task: [describe]. List the tools it needs, the permission mode, what it should log, and where a person approves." },
          { label: "From session to script", text: "Turn what we just did in this Claude Code session into a headless run I can schedule: the command, the allowed tools and the output format." },
        ]}
      />
    </div>
  );
}
