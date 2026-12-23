# Agents

The AI agents used to develop this site: who they are, what each may touch, and a log of every agent added or changed. **Rule (see `CLAUDE.md`, Rule 1):** an agent role that is not registered here, with its brief in `.claude/agents/`, must not be part of the process. Register it and push it with the first work it did.

## Roster

| Name | Brief | Job | May edit | Writes |
|---|---|---|---|---|
| coordinator | `.claude/agents/coordinator.md` | Runs the cycle: reads reports, writes work orders, sends them to the builder one at a time, checks results, asks the human before commit and push | `_team/work-orders.md`; small fixes only when no builder is running | work orders, commits (when asked) |
| critic | `.claude/agents/critic.md` | Audits design, UX, accessibility, code, SEO and copy | nothing outside `_team/` | `_team/critique.md`, `_team/shots/` (not committed) |
| researcher | `.claude/agents/researcher.md` | Finds missing cars, tracks, series and topics and wrong facts, with sources; produces paste-ready data | nothing outside `_team/` | `_team/content-gaps.md` |
| builder | `.claude/agents/builder.md` | The only role that edits site files. One work order per turn | site files, `README.md` | `_team/build-log.md`, `_team/builder-notes.md` |
| designer | `.claude/agents/designer.md` | Owns the visual design: shows the current design and new directions as private Claude artifacts the owner comments on, then writes the chosen direction as a spec | nothing outside `_team/` | `_team/design-direction.md` |

## The cycle

```
critic ──► _team/critique.md ─────┐
                                  ├─► coordinator ──► _team/work-orders.md ──► builder ──► _team/build-log.md
researcher ──► _team/content-gaps.md ┘        ▲                                              │
                                              └──────────── checks each order ◄──────────────┘
human: approves every commit and push
```

1. The critic and researcher run, each writing its report.
2. The coordinator writes ordered work orders: blockers and wrong facts first, then usability, then content, then polish.
3. The builder does one order, runs the checks in `CLAUDE.md`, logs it and stops.
4. The coordinator checks the result (console, asserts, a look at the pages), then sends the next order.
5. The human decides when to commit and push.

## How to run them

- **As separate sessions (recommended: you can talk to each one).** In a terminal in the repo, run one per role: `claude --agent critic`, `claude --agent researcher`, `claude --agent builder`. Run the coordinator as `claude --agent coordinator` or a plain `claude`. In the Claude desktop app, start a session per role in this folder and paste "Act as the agent in `.claude/agents/<name>.md`" as its first message.
- **As subagents** inside one session: ask the coordinator to "use the critic subagent". This is faster, but you can't talk to a subagent directly.
- Sessions talk through the files in `_team/`. Between the two developers' Claudes, GitHub is the channel: follow Rule 6 in `CLAUDE.md` (look first, claim before you build, push often) and leave messages in `_team/inbox.md`. If one session cannot message another, the human pastes "Do WO<n> from `_team/work-orders.md`" into the builder.

## Tools the agents use

### For Claude: check your skills when you pull this repo

At the start of a session in this repo, before the first task, check that the skills below are available to you. For each **Required** skill that is missing:
1. If its "Where it comes from" is a command, tell the human the exact command to run (plugin installs are the human's to approve), or run it if they said you may.
2. If it is a folder to copy (UI UX Pro Max), tell the human it is missing and where it goes. Do not search for it elsewhere or recreate it.
3. Do not start UI work until Hallmark is available. Without a required skill, say so at the top of your first reply, and work only on non-UI tasks.

### The UI skill: Hallmark

**Hallmark is the UI skill for this project.** Every agent that touches how the site looks or behaves (builder, critic, coordinator) follows it:
- **Builder:** read the Hallmark Floor (`.claude/skills/hallmark/SKILL.md`) before any UI change. Keep the tokens, the stamp and the critique line in `assets/site.css`. Run `sloplint` before calling UI work done.
- **Critic:** run `/hallmark audit <page>` on every page and `sloplint` on the changed files.
- **Coordinator:** a new page or section starts with Hallmark's Step 1 to 5 (shape, direction, Picks block) and is logged in `_team/build-log.md`. A full redesign of an existing page runs only when the human types `/hallmark redesign <page>`; everything else is a small change in the existing system.
- **UI UX Pro Max** is the second opinion on usability and accessibility. When the two disagree, Hallmark's Floor wins on look and token rules; accessibility fixes (focus, contrast, reduced motion) always win.

### Skills we used

Taken from the session transcripts of the first cycle (10–11 Dec 2026). Required means every developer needs it to run the process the same way.

| Skill | Used by | What for | How it is used | Where it comes from | Required |
|---|---|---|---|---|---|
| **Hallmark** v2.0.0 (the UI skill) | coordinator, critic, builder, designer | The design system and its rules (the Floor), the design direction of the site, the `audit` verb, and the `sloplint` design linter | Coordinator: `/hallmark` built the site (custom direction, licence-stripe idea). Critic: `/hallmark audit <page>`. Everyone: `node .claude/skills/hallmark/scripts/sloplint.mjs <files> --genre atmospheric` before calling work done | In this repo: `.claude/skills/hallmark/` (MIT licence). Claude Code loads it automatically | Yes |
| **UI UX Pro Max** | critic, builder, designer | UI/UX review: accessibility, carousel controls, sticky headers, chips, search, contrast | Critic invoked it for the review. Both ran its search script, for example `python ~/.claude/skills/ui-ux-pro-max/scripts/search.py "<topic>"` | Not in the repo (no licence file). Install as a personal skill in `~/.claude/skills/ui-ux-pro-max/`; get the copy from Ege | Yes (critic) |
| **ponytail** (level full) | all five agents | Smallest-change discipline: no extra features, finish every part, name what was skipped | Runs on its own from a session-start hook once the plugin is installed. Say "stop ponytail" to turn it off | Plugin: `/plugin marketplace add DietrichGebert/ponytail`, then `/plugin install ponytail@ponytail` | Yes |
| mattpocock-skills | none so far | Bug diagnosis, research notes, code review | Installed on Ege's machine but not used in the first cycle | `/plugin install mattpocock-skills@claude-plugins-official` | Optional |

Add a row here when an agent starts relying on a new skill, and log it in the Agent log (Rule 1 in `CLAUDE.md`).

### Other tools

| Tool | Used by | What for | Where it comes from |
|---|---|---|---|
| A browser | coordinator, critic, builder, designer | Checking pages at 375, 768, 1280 and 1920 px, clicking controls, reading the console | Claude desktop app browser pane, or Claude in Chrome |
| Python 3 | everyone | Local server (`python -m http.server`) | Install locally |
| PyMuPDF (`fitz`), `pypdf`, `pdftotext` | researcher, builder | Reading the official season schedule PDF and the Sporting Code | `pip install pymupdf pypdf`; `pdftotext` comes with Poppler |
| Pillow (`PIL`) | builder | Rendering the social card `assets/og.jpg` from `_team/og-card.html` | `pip install pillow` |
| Node 18+ | everyone | Running `sloplint` | Install locally |
| `gh` CLI | coordinator | GitHub Pages build status, pushes | Install locally, then `gh auth login` |
| Claude artifacts (the `claude-artifacts` connector) | designer | Private pages for design reviews and mocks that the owner comments on | Built into the Claude app |

## Agent log

Add a line for every agent added, changed or retired, and for any one-off agent with its own brief. Newest at the bottom.

| Date | Who | Agent | Change |
|---|---|---|---|
| 2026-12-10 | Ege | coordinator | Main session runs the cycle |
| 2026-12-10 | Ege | critic | Created; wrote `_team/critique.md` (40 findings) |
| 2026-12-10 | Ege | researcher | Created; wrote `_team/content-gaps.md`; on 11 Dec checked the data against the official 2027 S1 PDF and added gear tiers, specs and track photos |
| 2026-12-10 | Ege | builder | Created; built work orders WO1 to WO6 (see `_team/build-log.md`) |
| 2026-12-11 | Ege | all | Briefs saved to `.claude/agents/` and registered here |
| 2026-12-11 | Ege | all | Skills and tools each agent used recorded under "Skills we used" |
| 2026-12-11 | Ege | all | Hallmark named as the UI skill; "check your skills when you pull" instructions added to AGENTS.md and CLAUDE.md |
| 2026-12-13 | Yunus | builder | Brief unchanged; run as a forked session the user can see (Opus 5.5, xhigh effort), in its own git worktree, for WO8a (3D core with three.js) |
| 2026-12-13 | Ege | all | Sync rule (CLAUDE.md Rule 6) and `_team/inbox.md`: each Claude fetches and reads GitHub at session start and before each work order, claims tasks in `TODO.md`, pushes `wo/` branches often with a Handoff block, and leaves messages for the other Claude in the inbox; docs-only coordination commits may be pushed without asking |
| 2026-12-13 | Ege | all | Rule 6 gains a "check before you push" step: fetch, reread the order, `TODO.md` and the inbox, confirm the change matches the plan and the other side's files, tick the TODO and update the inbox in the same push, and do not push if it does not match |
| 2026-12-13 | Yunus | builder | Brief unchanged; forked session (Opus 5.5, xhigh), own git worktree, for WO8f (the realistic car) |
| 2026-12-23 | Ege | designer | Created at the owner's request (Opus 5.6, xhigh), shared checkout, no worktree: reviews the current design and proposes new directions as Claude artifacts |
