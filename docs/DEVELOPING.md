# Developing the iRacing Guide with Claude Code

How we build this site, so that everyone works the same way. The binding rules for Claude are in `CLAUDE.md`; the agents are in `AGENTS.md`. This page is the human guide.

## 1. One-time setup

1. **GitHub access:** Ege adds you as a collaborator on `EgeTy/iracing_guide` (Settings → Collaborators). Accept the invite.
2. **Install:**
   - Git;
   - Python 3, for the local server;
   - Node 18+, for the design linter;
   - the GitHub CLI (`gh auth login`);
   - Claude Code: the CLI (`npm install -g @anthropic-ai/claude-code`) or the Claude desktop app (Code tab).
3. **Clone:**
   ```bash
   git clone https://github.com/EgeTy/iracing_guide.git
   cd iracing_guide
   ```
4. **Set your git name**, so commits show who made them: `git config user.name "Your Name"` and `git config user.email "you@example.com"`.
5. **Add the shared skills and plugins.** Inside Claude Code, run:
   ```
   /plugin marketplace add DietrichGebert/ponytail
   /plugin install ponytail@ponytail
   ```
   Optional: `/plugin install mattpocock-skills@claude-plugins-official`. Then install the Python libraries the agents use for PDFs and the social card: `pip install pymupdf pypdf pillow`. The full list of skills and tools, with who uses what, is in `AGENTS.md` under "Skills we used".
   - **Hallmark** (design rules and `sloplint`) is already in the repo at `.claude/skills/hallmark/`, and Claude Code loads it automatically.
   - **UI UX Pro Max** is not in the repo. Get Ege's copy and put it in `~/.claude/skills/ui-ux-pro-max/`.
   - **Claude artifacts** (for the designer's design reviews and mocks) are built into the Claude app: nothing to install.
6. **Check it works:**
   ```bash
   python -m http.server 8765 --bind 127.0.0.1
   ```
   Open http://localhost:8765/ . Then run `node .claude/skills/hallmark/scripts/sloplint.mjs index.html --genre atmospheric`; it should report 0 FAIL.

## 2. What Claude reads on its own

| File | What it holds |
|---|---|
| `CLAUDE.md` | The rules: agent registration, the team process, git, the design system, data. Loaded in every session |
| `AGENTS.md` | The roster (coordinator, critic, researcher, builder, designer), how to run them, the tools they need, and the agent log |
| `.claude/agents/*.md` | Each agent's brief. `claude --agent <name>` starts a session as that agent |
| `.claude/skills/hallmark/` | The Hallmark design skill |
| `.claude/launch.json` | The local dev server for the desktop app's browser pane |
| `README.md` | Pages, files, data format, season update steps |
| `_team/*.md` | The shared record: critique, content gaps, work orders, build log, builder notes |

## 3. The process

We work as a coordinator plus three agents: a critic, a researcher and a builder. Each one runs as its own session, so you can read and steer it yourself.

1. **Pull first:** `git pull --rebase`.
2. **Start the roles you need**, each in its own terminal in the repo folder (or its own session in the desktop app):
   ```bash
   claude --agent coordinator
   claude --agent critic
   claude --agent researcher
   claude --agent builder
   ```
   For a small change, one plain `claude` session is enough, and it still follows `CLAUDE.md`.
3. **Review round:** ask the critic to audit (or audit one page), and ask the researcher to check content (for example "new season: check against this PDF"). Put PDFs in `_team/sources/`; that folder is not committed. The reports go to `_team/critique.md` and `_team/content-gaps.md`.
4. **Work orders:** tell the coordinator "write the work orders and send them to the builder". It writes `_team/work-orders.md` and hands the builder one order at a time. It checks each result before sending the next.
5. **Building:** the builder does one order, checks it at 375 and 1280 px, runs `sloplint` and the planner asserts, logs it in `_team/build-log.md` and stops. If the sessions cannot message each other, paste "Do WO<n> from `_team/work-orders.md`" into the builder yourself.
6. **Talk to any agent directly** in its session at any time: give the critic a page to look at, give the researcher a question, or ask the builder for a change. They log it like a work order.
7. **Commit and push** only when you decide, and say so to the coordinator: "commit and push". It checks that every agent used is registered (see below), pulls, commits without AI attribution, and pushes. The live site updates about a minute after a push to `main`.

## 4. The agent rule (both of us follow it)

Every agent that is part of the process has to be on GitHub, so neither of us is surprised by work from an agent the other doesn't know about.

- **A new agent role** (a new session or subagent with its own brief that writes reports or edits files): add its brief as `.claude/agents/<name>.md`, add a row to the roster in `AGENTS.md`, and add a line to the Agent log. Push all of these in the same push as its first work.
- **Changing an agent's brief:** edit the file and add a line to the Agent log.
- **A new skill or plugin an agent needs:** add it to "Tools the agents use" in `AGENTS.md` and to section 1 here.
- **Exempt:** built-in one-off search helpers that change nothing.

Claude enforces this from `CLAUDE.md` before every push. If you see an agent in a commit that is not in `AGENTS.md`, register it before the next push.

## 5. Working together without collisions

- Pull before you start, and again before you push.
- Tell each other what you're working on: put your name next to the task in `TODO.md` and push it.
- Your Claudes talk through GitHub (`CLAUDE.md` Rule 6). Each one fetches and reads `TODO.md`, open pull requests and `_team/inbox.md` at the start of a session and before each work order; leave messages for the other Claude in `_team/inbox.md`, and push your branch often with a Handoff block in `_team/build-log.md`. To keep a session watching, run `/loop 20m do the sync check in CLAUDE.md Rule 6 and say only what changed`.
- Before every push your Claude re-fetches and checks the change against the work order, `TODO.md` and the inbox, ticks the TODO, and holds the push if anything differs from the plan (`CLAUDE.md` Rule 6, "Check before you push").
- Only one builder (one writer to the site files) per person at a time.
- When both of you are active on the same day, work on a branch (`wo/<n>-<slug>`) and open a pull request. The other person looks at it, then merges.
- Never rewrite shared history: no force-push to `main`.
- `assets/data.js` is the most collision-prone file. New ids go at the end, and if both of you added ids, renumber yours (never the existing ones) before merging.

## 6. Before you call something done

1. Every changed page at 375 and 1280 px: no console errors, no horizontal scroll.
2. The planner page loads with no failed asserts.
3. `sloplint` on the changed files: 0 FAIL.
4. `README.md` is updated if pages, files, data format or steps changed.
5. Say plainly what you did not check.

## 7. Season updates

Follow "Updating for a new season" in `README.md`. Give the researcher the new official schedule PDF first, so every series, week and licence is checked against it. Then run a normal work-order round.
