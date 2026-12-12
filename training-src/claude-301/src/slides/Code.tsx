import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Head, TryIt } from "../components/Kit";
import { Icon, type IconName } from "../components/Icon";
import { Win, T, Steps, Tabs, Pill, Panel, Disclaimer } from "../components/Mock";
import x from "./x.module.css";
import k from "./Code.module.css";

/* ---------- 1. Where it runs ---------- */

const SURF: { id: string; label: string; icon: IconName; who: string; body: string }[] = [
  { id: "term", label: "Terminal", icon: "terminal", who: "Builders and anyone happy with a command line", body: "Type claude in a project folder. The full tool: every setting, every mode, scriptable." },
  { id: "desktop", label: "Desktop app", icon: "keyboard", who: "Analysts and ops people", body: "The Code tab in the Claude desktop app: pick a folder, chat, and review changes visually. No terminal needed." },
  { id: "ide", label: "Editor", icon: "code", who: "Developers", body: "VS Code, Cursor and JetBrains extensions show proposed edits inline next to your code." },
  { id: "web", label: "Web and phone", icon: "globe", who: "Anyone, away from their desk", body: "claude.ai/code runs tasks in the cloud on a GitHub repository, and you can check on them from your phone." },
];

export function WhereCode() {
  const [id, setId] = useState("desktop");
  const s = SURF.find((z) => z.id === id)!;
  return (
    <div>
      <Head title="Claude Code: an agent for files, scripts and code" />
      <div className={x.two}>
        <div className={x.col}>
          <Tabs items={SURF.map((z) => ({ id: z.id, label: z.label, icon: z.icon }))} value={id} onChange={setId} />
          <AnimatePresence mode="wait">
            <motion.div key={id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
              {id === "term" && (
                <Win kind="terminal" title="~/lakeshore/reports" height={330}>
                  <T kind="dim">$ claude</T>
                  <T kind="you">Every Monday I clean stock-export.csv by hand. Write a script that does it.</T>
                  <T kind="tool">Read stock-export.csv (2,140 rows)</T>
                  <T kind="out">I see duplicate SKUs, prices stored as text and blank warehouse codes.</T>
                  <T kind="tool">Write clean_stock.py</T>
                  <T kind="tool">Bash python clean_stock.py stock-export.csv</T>
                  <T kind="ok">2,140 rows in, 2,096 out: 44 duplicates removed. Saved stock-clean.csv.</T>
                </Win>
              )}
              {id !== "term" && (
                <Win title={id === "web" ? "claude.ai/code" : id === "ide" ? "VS Code · clean_stock.py" : "Claude · Code"} height={330}>
                  <div className={k.surf}>
                    {id === "ide" ? (
                      <div className={k.ide}>
                        <div className={k.ideCode}>
                          <span className={k.ln}>12</span> df = pd.read_csv(path)
                          <br />
                          <span className={k.ln}>13</span>
                          <span className={k.del}> df = df.dropna()</span>
                          <br />
                          <span className={k.ln}>13</span>
                          <span className={k.add}> df = df.drop_duplicates(subset=["sku"])</span>
                          <br />
                          <span className={k.ln}>14</span>
                          <span className={k.add}> df["price"] = df["price"].str.replace("$", "").astype(float)</span>
                        </div>
                        <div className={k.ideChat}>
                          <b>Claude</b>
                          <span>Dropping every row with a blank would lose 300 good rows. I only remove duplicates and fix prices.</span>
                          <span className={k.accept}>Accept · Reject</span>
                        </div>
                      </div>
                    ) : (
                      <div className={k.desk}>
                        <div className={k.deskBar}>
                          <Icon name="folder" size={14} /> {id === "web" ? "lakeshore/reports · cloud session" : "~/lakeshore/reports"}
                        </div>
                        <div className={k.deskMsg} data-you>
                          Write a script that cleans stock-export.csv every Monday.
                        </div>
                        <div className={k.deskMsg}>Done: clean_stock.py, tested on this week's export. 44 duplicates removed.</div>
                        <div className={k.deskFiles}>
                          <span>
                            <Pill tone="ok">+ new</Pill> clean_stock.py
                          </span>
                          <span>
                            <Pill tone="ok">+ new</Pill> stock-clean.csv
                          </span>
                          <span className={k.review}>Review changes</span>
                        </div>
                      </div>
                    )}
                  </div>
                </Win>
              )}
            </motion.div>
          </AnimatePresence>
          <Disclaimer />
        </div>
        <Panel title={s.label} height={412}>
          <Pill tone="accent">{s.who}</Pill>
          <p>{s.body}</p>
          <p className={x.muted}>The same agent everywhere: it reads a folder, writes and edits files, and runs commands, then shows you what it changed. It needs a paid Claude plan or an API account.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "A first non-code task", text: "Look at the files in this folder and tell me what each one is for. Don't change anything." },
          { label: "Script a chore", text: "Every week I clean this CSV by hand: [steps]. Write a script that does it, test it on this file, and tell me how many rows changed and why." },
        ]}
      />
    </div>
  );
}

/* ---------- 2. A first task ---------- */

const FIRST = [
  { title: "Ask for a plan first", body: "In plan mode Claude reads and proposes; it changes nothing until you approve." },
  { title: "It explores", body: "It reads the files it needs and tells you what it found." },
  { title: "It asks to write", body: "A new file or a command it hasn't been allowed yet: you approve it or say no." },
  { title: "It checks its own work", body: "It runs the script and compares the counts. Ask it to show the proof." },
];

export function FirstTask() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="A first task in Claude Code" />
      <div className={x.two}>
        <div className={x.col}>
          <Win kind="terminal" title="~/lakeshore/reports · claude" height={420}>
            <T kind="you">Merge the 12 monthly sales files into one sheet with a month column. Plan first.</T>
            <T kind="dim" on={i === 0}>⏸ plan mode on</T>
            <T kind="tool" on={i >= 1}>Read sales-01.xlsx … sales-12.xlsx</T>
            <T kind="out" on={i >= 1}>Months 1 to 9 use “Region”; 10 to 12 use “Territory”. I'll map both to Region.</T>
            <T kind="out" on={i >= 1}>Plan: 1. read all 12  2. rename the column  3. write sales-2026.xlsx  4. check row counts</T>
            <T kind="ask" on={i >= 2}>Create file merge_sales.py?  1. Yes  2. Yes, and don't ask again  3. No</T>
            <T kind="tool" on={i >= 3}>Bash python merge_sales.py</T>
            <T kind="ok" on={i >= 3}>12 files, 18,420 rows in; sales-2026.xlsx has 18,420 rows. Totals match each month.</T>
          </Win>
          <Disclaimer>Illustrative. Shift+Tab switches modes in the terminal.</Disclaimer>
        </div>
        <Steps items={FIRST} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Plan, then build", text: "Plan first: read the files, tell me what you found and the steps you'd take. Wait for my OK before writing anything." },
          { label: "Prove it", text: "When you're done, show me the check you ran: row counts in and out, and totals before and after." },
        ]}
      />
    </div>
  );
}

/* ---------- 3. Permission modes ---------- */

const MODES = [
  { id: "default", status: "⏸ manual mode on", name: "Manual", note: "Reads run. Edits and commands ask first. A good start in a project you don't know yet." },
  { id: "acceptEdits", status: "⏵⏵ accept edits on", name: "Accept edits", note: "File edits and common file commands in the project folder run; other commands ask." },
  { id: "plan", status: "⏸ plan mode on", name: "Plan", note: "Reads and proposes only. Nothing changes until you approve the plan." },
  { id: "auto", status: "⏵⏵ auto mode on", name: "Auto", note: "Now the default in the terminal and VS Code. A classifier reviews each action and blocks risky ones, such as force pushes or running a downloaded script. Anthropic says it cuts prompts without guaranteeing safety." },
];

const CACTIONS: { label: string; r: Record<string, "run" | "ask" | "no" | "check"> }[] = [
  { label: "Read files", r: { default: "run", acceptEdits: "run", plan: "run", auto: "run" } },
  { label: "Edit a file", r: { default: "ask", acceptEdits: "run", plan: "no", auto: "check" } },
  { label: "Run the tests", r: { default: "ask", acceptEdits: "ask", plan: "no", auto: "check" } },
  { label: "Push to the shared repository", r: { default: "ask", acceptEdits: "ask", plan: "no", auto: "check" } },
  { label: "Force-push over others' work", r: { default: "ask", acceptEdits: "ask", plan: "no", auto: "ask" } },
];

export function CodeModes() {
  const [m, setM] = useState(3);
  const mode = MODES[m];
  const pill = (v: string) =>
    v === "run" ? <Pill tone="ok">Runs</Pill> : v === "ask" ? <Pill tone="warn">Asks</Pill> : v === "check" ? <Pill tone="accent">Checked</Pill> : <Pill>Not in this mode</Pill>;
  return (
    <div>
      <Head title="Permission modes in Claude Code" />
      <div className={x.two}>
        <div className={x.col}>
          <div className={x.row}>
            <button type="button" className={k.key} onClick={() => setM((m + 1) % MODES.length)}>
              <kbd>⇧ Shift</kbd> + <kbd>Tab</kbd>
            </button>
            <span className={k.status}>{mode.status}</span>
          </div>
          <div className={k.modeRow}>
            {MODES.map((z, j) => (
              <button key={z.id} type="button" className={k.modeChip} aria-pressed={j === m} onClick={() => setM(j)}>
                {z.name}
              </button>
            ))}
          </div>
          <div className={k.matrix}>
            {CACTIONS.map((a) => (
              <div key={a.label} className={k.mRow}>
                <span>{a.label}</span>
                <motion.span key={mode.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {pill(a.r[mode.id])}
                </motion.span>
              </div>
            ))}
          </div>
        </div>
        <Panel title={mode.name} height={400}>
          <p>{mode.note}</p>
          <p className={x.muted}>
            Two more for scripts: dontAsk refuses anything that would prompt, and bypassPermissions skips every check. Use bypass only inside an isolated container or virtual machine. Allow rules in settings let you pre-approve specific commands, such as running your tests.
          </p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Pre-approve safely", text: "Which commands do you need for this project? Suggest narrow allow rules for the safe ones (like running the tests) and tell me which should always ask." },
          { label: "Stay in plan mode", text: "Stay in plan mode for this one: investigate why the totals don't match and propose a fix, but don't change any file." },
        ]}
      />
    </div>
  );
}

/* ---------- 4. Review the change ---------- */

const REVIEW = [
  { title: "Read the diff", body: "Green lines were added, red removed. Ask about any line you don't understand." },
  { title: "Ask why", body: "“Why did you change the date format?” Claude explains, or notices its own mistake." },
  { title: "Run it yourself", body: "Run the script on a copy, or have Claude run the tests and show the output." },
  { title: "Rewind if it's wrong", body: "Every prompt makes a checkpoint. /rewind restores the code, the conversation or both. Keep Git for anything that matters." },
];

export function Review() {
  const [i, setI] = useState(0);
  return (
    <div>
      <Head title="Review the change before you keep it" />
      <div className={x.two}>
        <div className={x.col}>
          <Win kind="editor" title="Changes · merge_sales.py" height={420}>
            <div className={k.diff}>
              <div className={k.dCtx}>  for f in files:</div>
              <div className={k.dCtx}>      df = pd.read_excel(f)</div>
              <div className={k.dDel}>-     df["date"] = pd.to_datetime(df["date"])</div>
              <div className={k.dAdd} data-hi={i === 1 || undefined}>+     df["date"] = pd.to_datetime(df["date"], dayfirst=True)</div>
              <div className={k.dAdd}>+     df = df.rename(columns={"{"}"Territory": "Region"{"}"})</div>
              <div className={k.dCtx}>      frames.append(df.assign(month=f.stem[-2:]))</div>
              <div className={k.side}>
                <AnimatePresence mode="wait">
                  <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    {i === 0 && <span>3 lines changed in 1 file. Nothing else touched.</span>}
                    {i === 1 && (
                      <span>
                        <b>You:</b> why dayfirst? <br />
                        <b>Claude:</b> The files use 03/04/2026 for 3 April. Without it, April 3 would read as March 4.
                      </span>
                    )}
                    {i === 2 && <span className={k.okLine}>$ python merge_sales.py → 18,420 rows, all 12 months, totals match.</span>}
                    {i === 3 && (
                      <span className={k.rewind}>
                        <b>/rewind</b>
                        <span>Restore code and conversation</span>
                        <span>Restore conversation</span>
                        <span>Restore code</span>
                      </span>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Win>
        </div>
        <Steps items={REVIEW} active={i} onPick={setI} />
      </div>
      <TryIt
        items={[
          { label: "Explain the diff", text: "Walk me through every change you made, file by file, in plain words. Flag anything that changes behaviour for existing users of this script." },
          { label: "Review it cold", text: "Review this change as a sceptical colleague who didn't write it. List real bugs only, with the line and how it would fail." },
        ]}
      />
    </div>
  );
}

/* ---------- 5. Teach it the project ---------- */

const FILES: { path: string; depth: number; title: string; body: string; sample: string }[] = [
  { path: "CLAUDE.md", depth: 0, title: "Standing instructions", body: "Read at the start of every session: what the project is, rules, commands to run.", sample: "# Reports folder\n- Never edit files in /raw; write to /out.\n- Dates are day-first (03/04 = 3 April).\n- Test with: python -m pytest" },
  { path: ".claude/skills/month-end/SKILL.md", depth: 1, title: "A skill", body: "A playbook Claude loads when the task matches, or when you type /month-end. Custom slash commands are now skills.", sample: "---\nname: month-end\ndescription: Build the month-end sales pack\n---\n1. Merge the monthly files…" },
  { path: ".claude/agents/reviewer.md", depth: 1, title: "A subagent", body: "A helper with its own instructions and tools; it works in its own context and hands back a summary.", sample: "---\nname: reviewer\ndescription: Reviews changes for bugs\ntools: Read, Grep\n---\nYou review diffs…" },
  { path: ".claude/settings.json", depth: 1, title: "Permissions and hooks", body: "Allow rules, and hooks: commands that run at set points, for example to block edits to /raw every time.", sample: '{\n  "permissions": { "allow": ["Bash(python -m pytest)"] },\n  "hooks": { "PreToolUse": [ … ] }\n}' },
  { path: ".mcp.json", depth: 0, title: "Project MCP servers", body: "Connectors for this project, shared with everyone who opens it. Review before trusting a project you didn't write.", sample: '{\n  "mcpServers": {\n    "inventory": { "type": "http", "url": "https://…" }\n  }\n}' },
];

export function ProjectSetup() {
  const [i, setI] = useState(0);
  const f = FILES[i];
  return (
    <div>
      <Head title="Teach Claude Code your project once" />
      <div className={x.two}>
        <div className={k.tree}>
          <span className={k.treeRoot}>
            <Icon name="folder" size={16} /> lakeshore-reports/
          </span>
          {FILES.map((z, j) => (
            <button key={z.path} type="button" className={k.treeItem} aria-pressed={j === i} style={{ paddingLeft: 16 + z.depth * 18 }} onClick={() => setI(j)}>
              <Icon name="doc" size={14} /> {z.path}
            </button>
          ))}
          <pre className={x.code} style={{ marginTop: "auto", height: 150 }}>
            {f.sample}
          </pre>
        </div>
        <Panel title={f.title} height={420}>
          <p>{f.body}</p>
          <p className={x.muted}>Commit these with the project so the whole team gets the same rules. Plugins bundle skills, agents, hooks and servers to share across projects.</p>
        </Panel>
      </div>
      <TryIt
        items={[
          { label: "Write the CLAUDE.md", text: "Look around this project and draft a short CLAUDE.md: what it is, folders not to touch, how to run and test it, and conventions you noticed. Keep it under 30 lines." },
          { label: "Make it a skill", text: "Turn the steps we just followed into a skill called month-end, with a clear description so you load it when I ask for the month-end pack." },
        ]}
      />
    </div>
  );
}
