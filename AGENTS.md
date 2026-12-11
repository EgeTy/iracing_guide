# Agents

The AI agents used to develop this site: who they are, what each may touch, and a log of every agent added or changed. **Rule (see `CLAUDE.md`, Rule 1):** an agent role that is not registered here, with its brief in `.claude/agents/`, must not be part of the process. Register it and push it with the first work it did.

## Roster

| Name | Brief | Job | May edit | Writes |
|---|---|---|---|---|
| coordinator | `.claude/agents/coordinator.md` | Runs the cycle: reads reports, writes work orders, sends them to the builder one at a time, checks results, asks the human before commit and push | `_team/work-orders.md`; small fixes only when no builder is running | work orders, commits (when asked) |
| critic | `.claude/agents/critic.md` | Audits design, UX, accessibility, code, SEO and copy | nothing outside `_team/` | `_team/critique.md`, `_team/shots/` (not committed) |
| researcher | `.claude/agents/researcher.md` | Finds missing cars, tracks, series and topics and wrong facts, with sources; produces paste-ready data | nothing outside `_team/` | `_team/content-gaps.md` |
| builder | `.claude/agents/builder.md` | The only role that edits site files. One work order per turn | site files, `README.md` | `_team/build-log.md`, `_team/builder-notes.md` |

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
- Sessions talk through the files in `_team/`. If one session cannot message another, the human pastes "Do WO<n> from `_team/work-orders.md`" into the builder.

## Tools the agents use

| Tool | What for | Where it comes from |
|---|---|---|
| Hallmark skill | Design rules, audit, `sloplint` | In this repo: `.claude/skills/hallmark/` (MIT) |
| UI UX Pro Max skill | UI/UX review (critic) | Not in the repo (no licence file). Install it as a personal skill in `~/.claude/skills/ui-ux-pro-max/`; ask Ege for the copy he uses |
| ponytail plugin | Smallest-change discipline | `/plugin marketplace add DietrichGebert/ponytail`, then `/plugin install ponytail@ponytail` |
| mattpocock-skills plugin | Diagnosing bugs, research, code review | `/plugin install mattpocock-skills@claude-plugins-official` |
| A browser | Checking pages at 375 and 1280 px | Claude desktop app browser pane, or Claude in Chrome |
| Python 3, Node 18+, `gh` CLI | Local server, `sloplint`, GitHub | Install locally |

## Agent log

Add a line for every agent added, changed or retired, and for any one-off agent with its own brief. Newest at the bottom.

| Date | Who | Agent | Change |
|---|---|---|---|
| 2026-12-10 | Ege | coordinator | Main session runs the cycle |
| 2026-12-10 | Ege | critic | Created; wrote `_team/critique.md` (40 findings) |
| 2026-12-10 | Ege | researcher | Created; wrote `_team/content-gaps.md`; on 11 Dec checked the data against the official 2027 S1 PDF and added gear tiers, specs and track photos |
| 2026-12-10 | Ege | builder | Created; built work orders WO1 to WO6 (see `_team/build-log.md`) |
| 2026-12-11 | Ege | all | Briefs saved to `.claude/agents/` and registered here |
