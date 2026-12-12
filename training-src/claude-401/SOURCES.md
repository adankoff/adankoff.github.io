# Claude 401: sources

Checked 2026-12-12. Admin features change often: re-check these pages before teaching the course, and update the slides that quote them.

Fictional examples only: Lakeshore Supply Co. (same company as Claude 101) and, in the capstone, Cedar & Lane Insurance Brokers. People, numbers and dashboards are invented.

## Plans (4.1 Team or Enterprise, 8 Capstone)
- https://claude.com/pricing — Team for 2–150 people with Standard and Premium seats; Enterprise from 20 seats. Enterprise-only: domain capture, role-based access, SCIM, audit logs, Compliance API, custom retention, IP allowlisting, HIPAA-ready offering. Both: SSO, domain verification, usage analytics, org-wide skills, connector controls. The course shows no prices.

## Identity and roles (4.2, 4.3)
- https://support.claude.com/en/articles/13132885-set-up-single-sign-on-sso — DNS TXT domain verification before SSO; SAML 2.0 or OIDC.
- https://support.claude.com/en/articles/13917894-sso-setup-okta — identity-provider guides (Okta, Entra ID).
- https://support.claude.com/en/articles/10276682 — JIT (Team and Enterprise) vs SCIM (Enterprise); SCIM wins if both are on; groups attribute for group-to-role mapping; domain capture needs enforced SSO, is irreversible and shows a preview.
- https://support.claude.com/en/articles/9267276-roles-and-permissions — User, Admin, Owner, Primary Owner; Enterprise "Custom" role status driven by group-assigned custom roles; project sharing restrictions.
- https://claude.com/changelog/custom-roles-owner-access — custom roles with Owner-level permissions (beta).

## Features and connectors (4.4, 4.5)
- https://support.claude.com/en/articles/16994751-artifacts-admin-guide-for-team-and-enterprise-plans — "Cloud code execution and file creation" (Capabilities) needed for Artifacts and Skills; external and public sharing toggles.
- https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization — Plugins & skills; provisioned skills; "User-created skills" policy.
- https://support.claude.com/en/articles/11176164-use-connectors — "Let members request connectors" (on by default for Team, off for Enterprise); Owners limit tools; only Owners add custom connectors.
- https://support.claude.com/en/articles/13065128-claude-in-chrome-admin-controls — Browser access, site allow and block lists; start restrictive.
- https://support.claude.com/en/articles/16635803-set-up-browser-use-in-claude-cowork-for-team-and-enterprise-plans — Cowork settings.
- https://claude.com/docs/connectors/custom/remote-mcp.md — custom connectors reach services not verified by Anthropic.

## Data, retention, audit, spend (4.6, 5.3)
- https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training — commercial data not used for training by default; feedback exception.
- https://support.claude.com/en/articles/10440198 — custom retention: Enterprise, minimum 30 days, Owners only, shortening deletes.
- https://support.claude.com/en/articles/9970975-access-audit-logs — CSV export of the last 180 days, emailed link, no content.
- https://platform.claude.com/docs/en/manage-claude/compliance-api — Compliance API: enabled on request; read and delete content.
- https://support.claude.com/en/articles/14782391-claude-enterprise-consumption-guide — spend limits by org, group and user; notices at 75% and 95%.
- https://claude.com/changelog/us-only-inference-enterprise — US-only inference for Enterprise.
- https://claude.com/regional-compliance — other regions.
- https://code.claude.com/docs/en/zero-data-retention — ZDR covers Claude Code on qualified Enterprise accounts, not Team or Enterprise chat.
- https://claude.com/changelog/enterprise-spend-analytics-and-alerts — analytics access by role; Analytics API.

## Trust Center (5.3)
- https://trust.anthropic.com/ — SOC 2 Type II, ISO/IEC 27001:2022, ISO/IEC 42001:2023, CSA STAR Level 2; BAA on request for eligible products; DPA and subprocessors.

## Prompt injection (5.2)
- https://www.anthropic.com/research/prompt-injection-defenses — no browser agent is immune; safeguards bring attack success to about 1%, still a meaningful risk.
- https://www.anthropic.com/news/claude-for-chrome — permissions and confirmations before high-risk actions.

## Rollout, metrics, champions, training (6, 7)
- https://academy.claude.com/tutorials/claude-enterprise-administrator-guide — 50–100 person pilot; staged features (Projects/Artifacts/connectors → Research → Claude Code/Skills → scheduled tasks/custom connectors); 2–3 champions per department; office hours for the first 30–60 days; follow-up session 2–4 weeks after launch; starting targets (70% weekly active seats, 25+ messages per user per week, 40% feature adoption, 3+ hours saved per user per week).
- https://academy.claude.com/courses — "AI Fluency: Framework and foundations"; "Deploying Claude Enterprise with confidence: The five decisions that shape your rollout".
- https://www.anthropic.com/ai-fluency — the 4Ds: Delegation, Description, Discernment, Diligence.
- https://www.anthropic.com/research/estimating-productivity-gains — Anthropic notes its own task-time estimates likely overstate real gains (6.4 "Count time saved honestly").

## Not confirmed, so not on the slides
- Admin toggles for memory, web search and the Office add-ins.
- Whether IP allowlisting is self-serve (two official pages disagree): the slide only says it is Enterprise.
- Whether custom retention covers Artifacts (pages disagree): the slide does not list what it covers.
- EU data residency for claude.ai Enterprise.
