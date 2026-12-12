# Claude 201 · sources

Feature names and behaviour checked against Anthropic's help center, product docs and Academy on **2026-12-12**. Recheck before each rebuild; these change often.

## What changed since Claude 101 was written (and how the course handles it)

| Change | Where it shows in 201 |
|---|---|
| Chat and Cowork are one conversation (no mode picker). Team orgs switched on 2026-12-01; the separate experience ends 2027-02-01. | 5.1 says "same conversation" and notes the older layout. |
| Approval mode is Auto / Manual ("Automatically approve" / "Manually approve"); admins can turn Auto off. | 5.4 |
| Customize holds Connectors, Skills and Plugins. | 1.5, 3.1 |
| Project roles are only "Can view" and "Can edit". | 2.4 |
| Artifact roles: Viewer, Commenter, Contributor (Team/Enterprise), Editor. No public publishing on Team/Enterprise. | 4.5 |

## Facts used, by section

### Skills (section 1, capstone)
- SKILL.md with required `name` (lowercase, hyphens, matches folder) and `description` (Claude reads it to decide when to load the Skill); extra files in the folder load when needed. https://claude.com/docs/skills/how-to.md
- Upload: Customize → Skills → Add → Upload skill (.zip, .skill or single .md). https://claude.com/docs/skills/how-to.md
- Needs code execution; on Team/Enterprise owners turn on Skills under Organization settings → Plugins & skills → Policy. https://support.claude.com/en/articles/12512180-use-skills-in-claude
- Share from the Skill's … menu → Share → Specific people (groups on Enterprise); recipients get it view-only under "Shared with you". Publish to org suggests Available to install / Installed by default / Required; policy is Requires review / Open / Off. https://support.claude.com/en/articles/12512180-use-skills-in-claude
- Owner provisioning, version history and revert, 30-day adoption and activity counts. https://support.claude.com/en/articles/13119606-provision-and-manage-skills-for-your-organization · https://claude.com/docs/plugins/admin.md
- Peer-shared Skills update at next use; org-published Skills stay on the approved version until a new one is approved. Same sources.
- Don't put credentials in Skills; use a connector. https://claude.com/docs/skills/how-to.md

### Projects (section 2)
- Sharing is Team/Enterprise only; General access "Only people invited" or "Everyone at [org]"; Can view / Can edit; chats stay private to each person. https://support.claude.com/en/articles/9519189-manage-project-visibility-and-sharing
- Owners can turn sharing off (Organization settings → Data and privacy → Sharing). https://support.claude.com/en/articles/9927533-control-project-sharing-for-your-organization
- Project instructions and Project knowledge. https://support.claude.com/en/articles/9517075-what-are-projects

### Connectors (section 3)
- Connectors are links to other apps; on Team/Enterprise an Owner adds them for the org and each member connects their own account. https://claude.com/docs/connectors/getting-started.md
- Per-conversation toggle under + → Connectors; first use asks Allow once / Always allow; Tool permissions: Always allow / Needs approval / Blocked. Same source.
- Only Owners add custom connectors on Team/Enterprise. https://claude.com/docs/connectors/custom/add-unlisted.md

### Artifacts (section 4)
- Share → Who has access: Only people invited / Anyone at [org] / Anyone with the link (off unless external sharing is on). Roles Viewer, Commenter, Contributor, Editor. https://support.claude.com/en/articles/9547008-share-artifacts
- AI-powered Artifacts use each viewer's own limits; owners can turn them off. Personal vs shared storage. Each viewer connects their own apps. https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them

### Hand-offs and schedules (section 5)
- Cowork and unified Claude; Claude asks before permanently deleting files in connected folders; Trusted folders. https://claude.com/docs/cowork/overview.md
- Plans and surfaces; tasks run in the cloud. https://claude.com/docs/cowork/surfaces.md
- Scheduled tasks: paid plans; Scheduled → New task; name, prompt, approval mode, frequency (hourly, daily, weekdays, weekly, manually), optional folder ("Require this computer"); avoid tasks that send messages. https://claude.com/docs/cowork/scheduled-tasks.md
- Admin switches for unified Claude, scheduled tasks and Auto approval. https://support.claude.com/en/articles/18342806-set-up-and-manage-the-new-unified-claude-experience-for-your-team-organization

### Keeping shared tools safe (section 6)
- Plugins bundle Skills, commands and connectors; org access Not available / Available to install / Installed by default / Required; pilot pattern (own account, share with a few, then org-wide). https://claude.com/docs/plugins/overview.md · https://claude.com/docs/plugins/admin.md
- Roles: Primary Owner, Owner, Admin, User; Owners control plugins and skills. https://support.claude.com/en/articles/9267276-roles-and-permissions

## Anthropic Academy (academy.claude.com)
- Claude 101: https://academy.claude.com/courses/claude-101
- Introduction to Claude Cowork: https://academy.claude.com/courses/introduction-to-claude-cowork
- Introduction to agent skills: https://academy.claude.com/courses/introduction-to-agent-skills
- Deploying Claude Enterprise with confidence: https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence
- AI Fluency: Framework and foundations: https://academy.claude.com/courses/ai-fluency-framework-foundations

## Not confirmed (worded to avoid relying on them)
- The exact label of the "deny" button on a tool-approval prompt (3.3 shows "Deny"; drawings carry an "illustrative" note).
- A "duplicate" or "remix" button for new Artifacts (the course doesn't mention one).
- Audit-log coverage of Skill and connector events (not mentioned).

## Course content
All companies, people and data are fictional (Lakeshore Supply Co., Brightline Logistics, Northgate Packaging, Cedar Pallet, Harbor Fleet, Lakeview Freight). App screens are original HTML drawings, not screenshots. No Anthropic logos.
