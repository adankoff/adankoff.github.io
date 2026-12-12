# Claude 301 sources

Facts on the slides were checked on 2026-12-12 against Anthropic's docs, Help Center, engineering blog and Claude Academy. Recheck before each rebuild: these features change often.

Where each section's facts come from:

| Course section | Notes below |
|---|---|
| 1 How an agent works | §1 |
| 2 Cowork in depth | §2 |
| 3 Claude in Chrome | §3 |
| 4 Connectors and MCP | §4 |
| 5 Claude Code | §5 |
| 6 The API and Agent SDK | §6 |
| 7 Test and watch it, 8 Capstone | §7 |
| Further learning | §8 |

Choices made from conflicting or unconfirmed sources:
- Connector tool permissions are shown as Always allow / Always ask / Blocked (the connectors article); the Cowork article still lists "Needs approval". The slide carries a "labels change" note.
- The Agent SDK package name `@anthropic-ai/claude-agent-sdk` comes from the SDK repo and quickstart; the slide says "check the current docs for exact option names".
- Scheduled tasks: both entry points (`/schedule` and Scheduled > New task) are on the slide.
- No prices, plan prices or vendor-reported safety percentages appear on slides.

# Research notes

Checked 2026-12-12 against Anthropic's live docs, Help Center, blog and Academy. Each fact carries its source. "UNCONFIRMED" marks things I could not verify; "CHANGED" marks things that differ from mid-2026 material.

## Big changes since mid-2026 (read first)

- CHANGED: API docs moved to **platform.claude.com/docs** (docs.anthropic.com links still exist but redirect/duplicate). Claude Code docs live at **code.claude.com/docs**. Academy is **academy.claude.com** ("Claude Academy"); anthropic.skilljar.com returned 403.
- CHANGED: Current models are **Claude Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5** (all 1M context). Mid-2026 decks naming Sonnet 4.5 / Opus 4.5 are out of date; Sonnet 4.5 is retired on the Claude API. https://platform.claude.com/docs/en/about-claude/models/overview
- CHANGED: **Cowork runs in the cloud** on web, desktop and mobile. Since Oct 6, 2026, new Pro/Max/Ultra tasks run in the cloud; the "Only on your computer" option was removed. https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile
- CHANGED: Approval modes across Cowork and Chrome are now **Manually approve / Automatically approve / Skip all approvals**. Old Chrome labels "Ask before acting" and "Act without asking" were renamed. https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide
- CHANGED: **Auto mode** is the built-in default for Claude Code in terminal and VS Code (v2.1.283+), all plans. `-p`/SDK runs default to Manual (v2.1.302+). https://code.claude.com/docs/en/permission-modes
- CHANGED: Claude Code "routines" are now **Cloud scheduled tasks**. https://code.claude.com/docs/en/overview
- CHANGED: Custom slash commands merged into **skills** (`.claude/commands/*.md` still works). https://code.claude.com/docs/en/skills
- NEW: **Ultra** plan appears in plan lists (Pro, Max, Ultra, Team, Enterprise). New: **Claude Managed Agents** (API, beta). New MCP spec revision **2026-07-28** (stateless; deprecates sampling, logging, roots).
- NEW: A beta **"new look"** UI (Free/Pro/Max/Ultra, not Team/Enterprise) moves plugins, connectors, skills and scheduled tasks under **Explore**. https://support.claude.com/en/articles/18694317-get-started-with-the-new-look-in-claude
- Team/Enterprise may have **"Chat and Cowork unified"**: no separate Chat/Cowork selector in the message box. https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork

---

## 1. How agents work

- **Workflows** = "systems where LLMs and tools are orchestrated through predefined code paths." **Agents** = "systems where LLMs dynamically direct their own processes and tool usage, maintaining control over how they accomplish tasks." https://www.anthropic.com/engineering/building-effective-agents
- Building block: the **augmented LLM** (LLM + retrieval, tools, memory). Workflow patterns: **prompt chaining** (with gates), **routing**, **parallelization** (sectioning / voting), **orchestrator-workers**, **evaluator-optimizer**. (same source)
- Start with the simplest solution; many apps need only one well-built LLM call. Agents fit open-ended problems where the number of steps can't be predicted; they cost more and can compound errors. (same source)
- Three principles: keep the design simple; show the agent's planning steps (transparency); craft the **agent-computer interface (ACI)** with good tool docs and testing. Example: requiring absolute file paths removed a class of errors ("poka-yoke" your tools). (same source)
- Guardrails: test in sandboxes, human checkpoints when blocked, stopping conditions such as max iterations. (same source)
- **Agent loop**: "gather context -> take action -> verify work -> repeat." Verification methods: rules (lint, type checks), visual feedback (screenshots), LLM-as-judge (useful but slower and less robust). https://claude.com/blog/building-agents-with-the-claude-agent-sdk (old anthropic.com/engineering URL 308-redirects here)
- **Tool use**: Claude returns `stop_reason: "tool_use"` with `tool_use` blocks; your code runs them and returns `tool_result`. **Client tools** run in your app; **server tools** (web search, web fetch, code execution, tool search) run on Anthropic's side. https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- **Permissions/approvals in the products**: manual approval, classifier-based automatic approval, or skip. In practice users approve 93% of manual prompts, which is why Anthropic built classifier-based auto mode ("approval fatigue"). https://www.anthropic.com/engineering/claude-code-auto-mode (Mar 25, 2026)

## 2. Claude Cowork

- **What it is**: Claude Code's agentic architecture for non-coding work, no terminal. Claude plans and runs multi-step tasks. Sessions run in the cloud and are saved to your account; open them on desktop, web or mobile. https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- **Plans**: Desktop (macOS, Windows, Linux beta): all paid plans (beta). Web and mobile: Pro, Max, Ultra, Team (beta), Enterprise when an owner enables "Cowork in the cloud." Free: not eligible. (same source)
- **Start**: in the message box select **"Cowork"** (bottom-left), describe the task, review the plan, let it run; **"Chat"** to go back. In the unified experience there's no selector. https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile
- **Folder access**: Claude reaches only folders you connect, and only while the desktop app is open and connected. Deleting files in connected folders asks permission by default ("deletion protection"; does not cover computer use or cloud files). Local files opened this way are processed on Anthropic's servers. https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
- **Progress**: step-by-step progress indicators, visible reasoning and plan; you can step in to redirect; follow the same cloud session from another surface; phone notification when done or input needed. (get-started + web/desktop/mobile articles)
- **Approval modes** (UI): **Manually approve**, **Automatically approve** (a check screens each action and blocks unsafe ones; connector tools set to "Always allow" aren't screened unless marked destructive), **Skip all approvals** (no checks; "Always ask" tools still prompt). Auto rolling out as default on Pro/Max/Ultra/Team; Manual default on Enterprise. Admins can restrict "Automatically approve." Anthropic: auto can miss risky actions; use Manual for high stakes. https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork
- **Long-running**: no conversation timeouts/context limits interrupting; cloud sessions continue with the laptop closed. Local sessions started before Oct 6 can end when the app closes or the machine sleeps. (same source)
- **Sub-agents**: Claude splits complex work into subtasks and may run several sub-agents in parallel. (same source)
- **Scheduled tasks**: type `/schedule` in a task, or **Scheduled** in the sidebar > **New task** > "Create with Claude" or "Set up manually" (name, prompt, approval mode, frequency, optional model and folder). Cadence: hourly, daily, weekly, weekdays, manual. Run in the cloud with no device online; choosing a folder turns on **"Require this computer."** Manage at claude.ai/scheduled-task (pause, resume, run now, view runs). All paid plans. https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork
  - Approvals in scheduled runs: an "Always ask" tool may stall the run or be skipped; to allow, set Manual and choose **"Allow for all scheduled runs"** (not possible if the org requires approval). (get-started article)
  - Conflict: the scheduling article doesn't mention `/schedule`; the get-started article does. Teach both entry points.
- **Plugins**: bundle skills, connectors and sub-agents for a role/team; saved to your account; work in chat, Claude Code and Cowork. Some local-MCP plugins are desktop-only. (get-started article)
- **Sandbox**: code and shell commands run in an isolated, temporary environment on Anthropic's servers, one per session; can't reach your home/company network; stops when idle; expires 30 days after creation. Isolation limits where code runs, not what Claude can do with the access you granted. UNCONFIRMED whether it's a VM (docs don't say; older material said local VM). https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
- **Instructions**: Global instructions at Settings > Cowork (or "Instructions for Claude" under Settings > Your Claude in the new experience); folder instructions per local folder, which Claude may update itself. Memory toggle in the "+" menu before the first message. (get-started article)
- **Computer use in Cowork**: Pro, Max, Ultra; beta and rolling out on Team/Enterprise; asks per application. https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile
- **Safety guidance**: start with lower-stakes tasks; dedicated working folder plus backups; avoid financial docs and credentials; allow internet only to trusted sites; watch for scope creep and stop the task; Manual for sensitive accounts, new tools, irreversible actions (send, purchase); install only verified extensions; you remain responsible for actions taken on your behalf. Network egress settings don't apply to web fetch/search, artifacts or MCPs. https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
- **Admin / audit**: owners can turn off web search, Claude in Chrome, linking cloud sessions to a user's computer; Enterprise skill/plugin scanning; web/mobile Cowork activity in the **Compliance API**; Cowork events to SIEM via **OpenTelemetry**. (same source)

## 3. Claude in Chrome

- **What it does**: browser extension; Claude reads pages, clicks, types, navigates, fills forms. Usable from the Chrome side panel, Cowork and Claude Code. Chrome only (not other Chromium browsers, not mobile). https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome
- **Plans**: Pro, Max, Ultra, Team, Enterprise. GA Aug 26, 2026 (all paid plans). https://claude.com/resources/articles/claude-in-chrome-generally-available
- **Two side panels**: **Cowork side panel** (a Cowork session, saved to history, syncs across surfaces, skills and connectors work; Max/Ultra/Team, Pro as rollout reaches, Enterprise if enabled) and **classic side panel** ("Switch back to classic"). Starts in **Automatically approve**. (get-started article)
- **Permission modes** (drop-down on the chat input): **Manually approve** (formerly "Ask before acting"; won't deviate from the approved plan without asking), **Automatically approve**, **Skip all approvals** (formerly "Act without asking"). https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide
- **Site-level permissions**: extension/Desktop/Code prompts **"Allow this action" / "Always allow actions on this site" / "Decline"**; Cowork side panel prompts **"Allow all for this website" / "Allow this time only" / "Deny."** Some sites show **"New permissions required"** for every action. Revoke under Extension settings > Permissions > **"Your approved sites."** (same source)
- **Always asks, any mode**: changing permission settings, granting authorizations, entering sensitive info, permanent deletions, downloads. (same source)
- **Blocked by default**: purchases/financial transactions, creating accounts, handling card/ID data, downloads from untrusted sources, investment advice, trades, modifying system files, following instructions found in emails or web content. (same source) Site categories blocked: adult content, pirated content; financial sites ask first. https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
- **Prompt-injection guidance**: risk "is not zero"; start with trusted sites; stop if Claude goes off-topic, visits unexpected sites or asks for sensitive info; use a separate browser profile without banking/health/government logins; don't open the panel on confidential pages (screenshots enter the conversation). HIPAA orgs: off by default, no BAA. (same source)
- **Defences (vendor-reported)**: probes scan tool results for injections and warn Claude; an action classifier checks each action against the original request. With both, no attacks succeeded against Sonnet 5, Opus 5, Mythos 5 in Anthropic's tests (0.3% vs Fable 5). https://claude.com/resources/articles/claude-in-chrome-generally-available ; earlier research https://www.anthropic.com/research/prompt-injection-defenses
- **Shortcuts**: save a prompt as a shortcut, run with "/". **Scheduled tasks**: clock icon, daily/weekly/monthly/annual; run only while Chrome is open (alarms permission). **Workflow recording**: record icon, classic panel only. Background workflows continue across tabs while Chrome is open. https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome
- In Claude Desktop: Settings > Customize > Connectors > Claude in Chrome > Configure; off by default per conversation. (same source)
- **Admin**: Team/Enterprise allowlists/blocklists, which also govern the built-in browser in Desktop and Claude Code. https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls
- UNCONFIRMED: a keyboard shortcut to open the side panel (not listed in the Help Center).

## 4. Connectors and MCP

- **MCP server primitives**: **Tools** (model-controlled functions that act), **Resources** (application-controlled read-only context, addressed by URI), **Prompts** (user-controlled templates, often surfaced as slash commands). https://modelcontextprotocol.io/docs/learn/server-concepts
- Spec revision **2026-07-28**: every request carries protocol version and client capabilities in `_meta` (stateless); results carry `resultType`. Sampling, logging and roots are deprecated in that revision (per the Academy course note). Same source + https://academy.claude.com/courses/model-context-protocol-advanced-topics
- MCP's recommended human-oversight controls: show available tools, approval dialogs per call, pre-approval settings for safe operations, activity logs. https://modelcontextprotocol.io/docs/learn/server-concepts
- **Local vs remote**: remote (web) connectors run from Anthropic's cloud and work on Claude, Cowork, Desktop, mobile; local servers run on your machine via **desktop extensions** in Claude Desktop only. https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
- **Connectors Directory**: "+" in chat (or "/") > Connectors > Manage connectors, or **Customize > Connectors** > "+". Entries show use cases and read/write abilities. **Interactive** badge = connector renders live UI in chat. Toggle connectors per conversation from "+" > Connectors. (same source)
- **Custom connector**: Pro/Max: Customize > Connectors > "+ Add" > **"Add custom connector"**, paste the server URL, pick auth (OAuth, API key via request headers, or none). Team/Enterprise: an Owner adds it under **Organization settings > Connectors**, then each member connects. Free plans: one custom connector. Server must be public HTTPS on port 443 (Anthropic's cloud connects, not your device). Custom connectors aren't verified by Anthropic. https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp
- **Desktop extensions**: one-click local MCP servers packaged as **.mcpb** (was .dxt). Install via Settings > Desktop app > Extensions "Manage" (older: Settings > Extensions) > Browse extensions, or Advanced settings > Install Extension… for a file. Sensitive fields stored in the OS keychain. Team/Enterprise: toggle public extensions, upload custom ones, allowlist. https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop
- **Admin tool permissions** (Team/Enterprise): Organization settings > Connectors > connector > **Tools** tab; per category or tool: **Always allow / Always ask** (previously "Needs approval") **/ Blocked**. Org-wide, users can't override; only narrows access. https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
  - Conflict: the Cowork article still lists four values ("Always allow," "Needs approval," "Always ask," "Blocked"). Check the live UI before teaching exact labels.
- **Other admin controls**: owner must enable a connector before members can; enabling doesn't grant access (each user authenticates); **auto-connect** (admin authorizes once for the org); member connector requests; file transfers (beta) off by default; "Share chats that use connectors" toggle; keep verified-domain services from personal accounts. (same source)
- **OAuth/permissions**: Claude inherits each user's permissions in the connected service; a shared credential reaches whatever it can reach. Review requested access at setup; disconnect unused services. Data processed by the third party under its terms, possibly outside the US. (same source)
- **Risks** to teach: prompt injection via connector content; write tools that send/delete; unverified custom servers; local MCP servers run with your computer's permissions. https://support.claude.com/en/articles/13364135-use-claude-cowork-safely

## 5. Claude Code

- **What**: agentic coding tool that reads your codebase, edits files, runs commands, integrates with dev tools. Surfaces: **Terminal CLI, VS Code (and Cursor), JetBrains, Desktop app ("Code" tab), Web (claude.ai/code) and mobile**; plus Remote Control, Channels, Chrome, Slack via **Claude Tag**, GitHub Actions, GitLab CI/CD, GitHub Code Review. Install: `curl -fsSL https://claude.ai/install.sh | bash` (also Homebrew, WinGet, apt/dnf/apk). Paid subscription or Console account. https://code.claude.com/docs/en/overview
- **Permission modes** (Shift+Tab / `--permission-mode`): https://code.claude.com/docs/en/permission-modes
  - `default` (alias `manual`, "⏸ manual mode on"): reads run; everything else prompts.
  - `acceptEdits` ("⏵⏵ accept edits on"): file edits and common fs commands in working dirs.
  - `plan` ("⏸ plan mode on"): read and plan; no edits until you approve the plan.
  - `auto` ("⏵⏵ auto mode on"): a classifier (Sonnet 5 by default) reviews actions; blocks e.g. `curl | bash`, prod deploys, force push, `git reset --hard`, secrets leaving the repo. Pauses back to prompting after 3 consecutive or 20 total blocks. Drops broad allow rules like `Bash(*)`. All plans; admins can disable. Requires Opus 4.6+/Sonnet 4.6+/Haiku 5.5/Fable on the Claude API.
  - `dontAsk`: denies anything that would prompt; for locked-down CI.
  - `bypassPermissions` (`--dangerously-skip-permissions`): only in isolated containers/VMs without internet; refused as root; admins can disable.
  - Doc says auto "reduces prompts but does not guarantee safety"; the engineering post reports it misses 17% of real overeager actions. https://www.anthropic.com/engineering/claude-code-auto-mode
- **CLAUDE.md**: markdown file in the project root read at the start of every session (standards, architecture, checklists); can read `AGENTS.md` instead; **auto memory** saves learnings across sessions. https://code.claude.com/docs/en/overview
- **Skills / slash commands**: a skill is a folder with `SKILL.md` (YAML frontmatter + instructions) in `~/.claude/skills/` or `.claude/skills/`; Claude loads it when relevant or you run `/name`. Progressive disclosure: only name/description sit in context until used. Custom commands merged into skills. Bundled: `/code-review`, `/batch`, `/debug`, `/loop`, `/claude-api`, `/doctor` and more. Open **Agent Skills** standard (agentskills.io). Cowork/cloud sessions load skills enabled on your claude.ai account, not local files. https://code.claude.com/docs/en/skills
- **Hooks**: deterministic commands at lifecycle points; configure in settings, inspect with `/hooks`. Key events: `SessionStart`, `UserPromptSubmit`, `PreToolUse` (can block), `PermissionRequest`, `PostToolUse`, `Notification`, `SubagentStart/Stop`, `Stop`, `PreCompact`, `SessionEnd` (30+ events total). Types: `command`, `http`, `mcp_tool`, `prompt` (LLM judges), `agent` (experimental). Most restrictive PreToolUse decision wins (deny > defer > ask > allow). Keep auto-approve matchers narrow. https://code.claude.com/docs/en/hooks-guide
- **Subagents**: own context window, system prompt, tool allowlist, permissions; only a summary returns. Built-ins: **Explore, Plan, general-purpose**. Defined in `.claude/agents/` or `~/.claude/agents/` (frontmatter: `name`, `description`, `tools`, `model`, `permissionMode`, `isolation: worktree`…). **Agent teams** = coordinated separate sessions for longer parallel work. https://code.claude.com/docs/en/sub-agents
- **Plugins**: a directory (manifest `.claude-plugin/plugin.json`) bundling skills, agents, hooks, MCP servers, "mods". `/plugin` > Discover. Official marketplace `claude-plugins-official` added on first run. Scopes: user, project, local. Plugins run code as you; enabled plugins cost context every turn. https://code.claude.com/docs/en/plugins
- **Checkpoints/rewind**: every prompt makes a checkpoint; `/rewind` (alias `/undo`) or Esc Esc: **Restore code and conversation / Restore conversation / Restore code / Summarize from here / Summarize up to here**. Not tracked: files changed only by Bash, most subagent edits, external changes. Not a replacement for Git. https://code.claude.com/docs/en/checkpointing
- **Reviewing diffs**: VS Code extension has inline diffs and plan review; Desktop app reviews diffs visually (`/desktop` hands a terminal session over). https://code.claude.com/docs/en/overview
- **Headless** ("Run Claude Code programmatically", i.e. the Agent SDK via CLI): `claude -p "…"`, `--allowedTools`, `--output-format text|json|stream-json`, `--json-schema`, `--continue/--resume`, `--permission-mode`, `--permission-prompts none` for unattended runs, `--max-budget-usd`. `--bare` skips CLAUDE.md, hooks, MCP auto-discovery; recommended for scripts and planned to become the default. Warning: without `--bare`, `-p` runs a repo's hooks and `.mcp.json` servers with no trust dialog. https://code.claude.com/docs/en/headless
- **GitHub Actions**: `anthropics/claude-code-action@v1`; `/install-github-app` quick setup; `@claude` in issues/PRs (interactive) or `prompt:` input (automation, incl. cron). Auth: `ANTHROPIC_API_KEY`, `CLAUDE_CODE_OAUTH_TOKEN` (`claude setup-token`), OIDC workload identity federation, or Bedrock / Google Cloud / Foundry. Only users with write access trigger runs; bots blocked unless `allowed_bots`. Guidance: secrets only in GitHub Secrets, least workflow permissions, review before merge, `--max-turns`, timeouts. https://code.claude.com/docs/en/github-actions
- **Sandboxing**: `/sandbox` turns on OS-level Bash sandboxing (macOS, Linux, WSL2): writes limited to the start folder and a temp folder; network asks before unapproved hosts; credential locations hidden by default (v2.1.341+). Not a security boundary; Read/Edit tools, hooks and local MCP servers run outside it. For real isolation use a container/VM. https://code.claude.com/docs/en/sandboxing
- **Scheduling**: Cloud scheduled tasks (formerly routines; `/schedule`), Desktop scheduled tasks (local), `/loop` (in-session polling). https://code.claude.com/docs/en/overview

## 6. API and Agent SDK

- **Current models** (Claude API IDs): `claude-fable-5-2` (demanding reasoning, long-horizon agents; $8/$40 per MTok), `claude-opus-5-5` (recommended default; $4/$20), `claude-sonnet-5-5` ($2/$10), `claude-haiku-5-5` (from $0.10/$0.50). All 1M context, 128K output, adaptive thinking. Mythos models are limited-access. https://platform.claude.com/docs/en/about-claude/models/overview
- **Messages API tool use**: define tools with `input_schema`; `tool_choice` (`auto`, `any`, `tool`, `none`); `strict: true` for schema-exact calls; SDK **tool runner** (beta) runs the loop for you. https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
- **Server tools** (Anthropic runs them): **web search** (`web_search_20260209`), **web fetch**, **code execution** (Python/Bash sandbox), **advisor tool**, **tool search**, **MCP connector**. Anthropic-schema client tools: memory, bash, text editor, computer use, browser use. Server tools can carry per-use charges. (same source)
- **MCP connector in API**: beta header `mcp-client-2025-11-20` (old `mcp-client-2025-04-04` deprecated); `mcp_servers` array + `mcp_toolset` in `tools`; allowlist/denylist tools; `authorization_token` for OAuth. Only tool calls supported; remote servers only (Streamable HTTP or SSE), no local STDIO. Not ZDR-eligible. https://platform.claude.com/docs/en/agents-and-tools/mcp-connector
- **Claude Agent SDK** (renamed from Claude Code SDK): the same tools, agent loop and context management as Claude Code, in Python and TypeScript; built-in tools, hooks, subagents, MCP, permissions, sessions, skills, plugins. Third parties may not offer claude.ai login; use API keys. Repos: `anthropics/claude-agent-sdk-python`, `anthropics/claude-agent-sdk-typescript`. https://code.claude.com/docs/en/agent-sdk/overview
  - UNCONFIRMED on the page: package names `claude-agent-sdk` (pip) and `@anthropic-ai/claude-agent-sdk` (npm); they come from the repo names and the quickstart.
- **Claude Managed Agents** (exists, beta, header `managed-agents-2026-04-01`, on by default for API accounts): hosted agent harness. Concepts: **Agent** (model, prompt, tools, MCP, skills), **Environment** (Anthropic cloud sandbox or self-hosted), **Session**, **Events** (SSE). Built-in tools: Bash, file ops, web search/fetch (domain allow/block lists), MCP. Supports scheduled deployments (cron). MCP credentials via vaults. Not ZDR or HIPAA eligible (except self-hosted). https://platform.claude.com/docs/en/managed-agents/overview
- **Which to use** (Anthropic's own table): Claude Code CLI for interactive work; **Agent SDK** to embed Claude Code's agent in your own app/process; **Client SDK** (Messages API) for full control and your own loop; **Managed Agents** for Anthropic-hosted, long-running, async work. https://code.claude.com/docs/en/agent-sdk/overview
- When to build vs use the app (course framing, from the above): if a person drives it and the work fits a chat/Cowork/Claude Code session, use the app; build when it must run inside your product, at volume, on triggers, or with custom tools and audit needs. Start simple (one call, then workflow, then agent). https://www.anthropic.com/engineering/building-effective-agents

## 7. Testing and watching automations

- **Success criteria**: specific, measurable, achievable, relevant. Dimensions: task fidelity, consistency, relevance/coherence, tone, privacy, context use, latency, price. https://platform.claude.com/docs/en/test-and-evaluate/develop-tests
- **Eval design**: task-specific test cases incl. edge cases (irrelevant, long, ambiguous, harmful input); automate grading; prefer volume of auto-graded cases over a few hand-graded. Graders: code-based (exact match, similarity, ROUGE), LLM-based (rubric/Likert; use a different model as judge), human. (same source)
- **Agent evals** ("Demystifying evals for AI agents", Jan 9, 2026): terms task, trial, grader, transcript, outcome, harness. Grade the **outcome** (end state, e.g. the booking exists), not the agent's claim or exact path. Capability evals start low; regression evals sit near 100%. Non-determinism: **pass@k** vs **pass^k** (75% per trial ≈ 42% to pass all 3). https://www.anthropic.com/research/demystifying-evals-for-ai-agents (read via search summary, not full text)
- **Improve from failures**: read outputs, especially failures; missing info → better search/context; repeated failure → add a rule/check; stuck → better tools; build a representative test set as features grow. https://claude.com/blog/building-agents-with-the-claude-agent-sdk
- **Logging/observability**: Claude Code OpenTelemetry (`CLAUDE_CODE_ENABLE_TELEMETRY=1`): metrics such as `claude_code.cost.usage`, `token.usage`, `commit.count`; events `user_prompt`, `tool_result`, `api_request`, `api_error`. Prompt/tool content logging is opt-in (`OTEL_LOG_USER_PROMPTS`, `OTEL_LOG_TOOL_DETAILS`). https://code.claude.com/docs/en/monitoring-usage
  - `claude -p --output-format json` returns `total_cost_usd`; `stream-json` shows `permission_denied`, `api_retry`, `system/init` (catch MCP/plugin load failures in CI). https://code.claude.com/docs/en/headless
  - Cowork: Compliance API, OpenTelemetry to SIEM, scheduled-run history. https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
- **Common failure modes**: overeager actions beyond intent (deleting remote branches from "clean up", hunting for other credentials after an auth error, guessing resource names, skipping verification); approving earlier steps doesn't cover later impact. https://www.anthropic.com/engineering/claude-code-auto-mode ; compounding errors in long loops. https://www.anthropic.com/engineering/building-effective-agents
- **Prompt-injection defences**: no browser agent is immune; layered defences (training, probes on tool results, action classifier); for builders: isolate the agent, allowlist domains, require human confirmation for account-changing or irreversible actions ("single most effective mitigation"). https://www.anthropic.com/research/prompt-injection-defenses ; https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool ; https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude (last two via search summary)
- **Human-in-the-loop**: checkpoints and stop conditions; Manual approval for irreversible steps; scheduled tasks start low-risk, avoid hard-to-undo actions, review outputs. (Cowork safety + Building effective agents)
- **Least privilege**: connect only needed folders/connectors; admin tool permissions (Always ask / Blocked for write tools); `--allowedTools` with narrow rules like `Bash(npm test)`; `dontAsk` in CI; GitHub workflow minimal permissions; bypass only in isolated containers. (sources in §4–5)

## 8. Claude Academy courses (academy.claude.com)

- Building effective human-agent teams (beta): https://academy.claude.com/courses/building-effective-human-agent-teams
- Introduction to Claude Cowork: https://academy.claude.com/courses/introduction-to-claude-cowork
- Claude Code 101: https://academy.claude.com/courses/claude-code-101
- Claude Code in Action: https://academy.claude.com/courses/claude-code-in-action
- Introduction to subagents (4 lessons, 45 min): https://academy.claude.com/courses/introduction-to-subagents
- Introduction to agent skills: https://academy.claude.com/courses/introduction-to-agent-skills
- Introduction to Model Context Protocol: https://academy.claude.com/courses/introduction-to-model-context-protocol
- Model Context Protocol: Advanced topics (pre-2026-07-28 spec; uses MCP Python SDK v1): https://academy.claude.com/courses/model-context-protocol-advanced-topics
- Building with the Claude API: https://academy.claude.com/courses/building-with-the-claude-api
- Tool use with the Messages API: https://academy.claude.com/courses/tool-use-with-the-messages-api
- Claude Platform 101: https://academy.claude.com/courses/claude-platform-101
- Introduction to evals: https://academy.claude.com/courses/introduction-to-evals
- Introduction to Claude Tag (Claude in Slack): https://academy.claude.com/courses/introduction-to-claude-tag
- Claude with Amazon Bedrock / Claude on Google Cloud: https://academy.claude.com/courses/claude-with-amazon-bedrock , https://academy.claude.com/courses/claude-with-google-cloud-s-vertex-ai
- Tutorial: Simplify your browsing experience with Claude in Chrome: https://academy.claude.com/tutorials/simplify-your-browsing-experience-with-claude-for-chrome
- Lesson: Continuous evals in CI (AI-native SDLC playbook): https://academy.claude.com/courses/ai-native-sdlc-playbook/continuous-evals-in-ci
- No dedicated Agent SDK course found. The "all" listing is paginated; I saw 24 courses plus the platform page.

---

## Sources

- https://www.anthropic.com/engineering/building-effective-agents — workflows vs agents, patterns, ACI, guardrails
- https://claude.com/blog/building-agents-with-the-claude-agent-sdk — agent loop, SDK rename, verification, improving agents
- https://www.anthropic.com/engineering/claude-code-auto-mode — auto mode design, 93% approval stat, miss rates (Mar 25, 2026)
- https://www.anthropic.com/research/demystifying-evals-for-ai-agents — agent eval terms, pass@k vs pass^k (Jan 9, 2026)
- https://www.anthropic.com/research/prompt-injection-defenses — browser prompt-injection defences
- https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork — Cowork overview, plans, approvals, scheduling, plugins
- https://support.claude.com/en/articles/15520349-use-claude-cowork-on-web-desktop-and-mobile — cloud vs local, surface feature table, Oct 6 change
- https://support.claude.com/en/articles/13364135-use-claude-cowork-safely — Cowork risks, sandbox, admin, audit
- https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork — scheduled tasks UI and behaviour
- https://support.claude.com/en/articles/18694317-get-started-with-the-new-look-in-claude — new look UI, Explore section
- https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome — Chrome install, panels, shortcuts, scheduling
- https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide — Chrome modes, site permissions, blocked actions
- https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely — Chrome safety guidance
- https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls — Chrome admin allow/blocklists (via search summary)
- https://claude.com/resources/articles/claude-in-chrome-generally-available — Chrome GA (Aug 26, 2026), probes, classifier stats
- https://modelcontextprotocol.io/docs/learn/server-concepts — MCP tools/resources/prompts, 2026-07-28 spec
- https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities — directory, admin tool permissions, security
- https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp — custom connectors by plan, network/auth needs
- https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop — desktop extensions (.mcpb)
- https://code.claude.com/docs/en/overview — Claude Code surfaces, CLAUDE.md, scheduling, install
- https://code.claude.com/docs/en/permission-modes — permission modes, auto mode details, version history
- https://code.claude.com/docs/en/skills — skills, commands merge, frontmatter
- https://code.claude.com/docs/en/hooks-guide — hook events and types
- https://code.claude.com/docs/en/sub-agents — subagents, built-ins, agent teams
- https://code.claude.com/docs/en/plugins — plugins, marketplaces, scopes
- https://code.claude.com/docs/en/checkpointing — checkpoints and /rewind
- https://code.claude.com/docs/en/headless — `claude -p`, `--bare`, output formats, unattended runs
- https://code.claude.com/docs/en/github-actions — claude-code-action v1, setup, security, costs
- https://code.claude.com/docs/en/sandboxing — Bash sandboxing
- https://code.claude.com/docs/en/monitoring-usage — OpenTelemetry metrics and events
- https://code.claude.com/docs/en/agent-sdk/overview — Agent SDK capabilities and comparison table
- https://platform.claude.com/docs/en/about-claude/models/overview — current models, IDs, pricing
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview — tool use loop, client vs server tools
- https://platform.claude.com/docs/en/agents-and-tools/mcp-connector — MCP connector beta, limits
- https://platform.claude.com/docs/en/managed-agents/overview — Claude Managed Agents
- https://platform.claude.com/docs/en/test-and-evaluate/develop-tests — success criteria and eval design
- https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool — browser tool injection guidance (via search summary)
- https://claude.com/resources/articles/best-practices-for-computer-and-browser-use-with-claude — confirmation before irreversible actions (via search summary)
- https://academy.claude.com/all and https://academy.claude.com/products/platform — Academy course listings
- https://academy.claude.com/courses/introduction-to-subagents — subagents course details
