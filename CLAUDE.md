# iRacing Guide: rules for Claude Code

Claude Code loads this file in every session in this repo. These rules apply to everyone who develops here (Ege and collaborators) and to every agent. Human guide: `docs/DEVELOPING.md`. Agent roster: `AGENTS.md`.

## What this is

A free, static iRacing guide on GitHub Pages: https://egety.github.io/iracing_guide/ . Plain HTML, CSS and JavaScript, no build step, no framework. Start with `README.md`: pages, files, data format, season update steps.

## Rule 1: agents are registered and pushed

Every agent that is part of how this project is developed must be on GitHub, so both developers know who did what.

- **A new agent role** (a session or subagent with its own brief that writes reports or edits files): add its brief as `.claude/agents/<name>.md`, add a row to the roster in `AGENTS.md`, and add a line to the Agent log in `AGENTS.md`. Commit these in the same push as the first work that agent did.
- **Changing a role's brief:** edit its `.claude/agents/<name>.md` and add a line to the Agent log.
- **Skills or plugins** an agent depends on: list them in `AGENTS.md` under "Tools the agents use" and in `docs/DEVELOPING.md`.
- **Exempt:** built-in one-off helpers that only read or search (for example the Explore subagent) and leave no file behind.
- Before every push, check: did anyone in this session start an agent that is not in `AGENTS.md`? If so, register it first.

## Rule 2: the team process

Work runs as a coordinator plus four roles (details in `AGENTS.md`):

1. **critic** audits design, UX, code and copy and writes `_team/critique.md`.
2. **researcher** finds missing or wrong content and writes `_team/content-gaps.md`, with a source next to every claim.
3. **coordinator** turns both reports into ordered work orders in `_team/work-orders.md`, sends one at a time to the builder, and checks each result before sending the next.
4. **builder** is the only role that edits site files. It does one work order per turn and logs it in `_team/build-log.md`.
5. **designer** owns the visual design: it shows directions to the human as private Claude artifacts and writes the chosen one as a spec in `_team/design-direction.md`.

The critic, researcher and designer never edit site files. Only one session edits site files at a time.

## Rule 3: git

- `git pull --rebase` before you start and before you push. Two people work on this repo.
- Commit or push only when the human asks. The live site updates on every push to `main`.
- One work order or one feature per commit, with a message that says what changed and why.
- Never add a `Co-Authored-By` line or any AI attribution to commits or PRs.
- Always update `README.md` when pages, files, data format or run steps change.
- Commit `_team/*.md`, which is the shared record. Never commit `_team/shots/` or `_team/sources/`: see `.gitignore`.
- If both developers work at the same time, use a branch per work order (`wo/<n>-<slug>`) and a pull request that the other person merges.

## Rule 4: design system

Hallmark is this project's UI skill (`.claude/skills/hallmark/`, details in `AGENTS.md` under "The UI skill"). Any UI change follows it. At the start of a session, check that the skills listed in `AGENTS.md` are available; if a required one is missing, say so and don't start UI work.

- Every colour and font goes through a token in `assets/tokens.css`. No literal colours past the token block.
- Reuse the components in `assets/site.css` before adding new ones. Keep the Hallmark stamp and critique line at the top of `site.css`.
- Licence colours (R D C B A) mean a licence. Don't use them as decoration.
- Hallmark Floor (the full skill is in `.claude/skills/hallmark/`):
  - no `transition: all`, and animate only `transform` and `opacity`;
  - `:focus-visible` on every control;
  - a `prefers-reduced-motion` fallback for every animation, and content visible without JS;
  - no eyebrows, tracked-caps labels or middle-dot meta strings;
  - never an invented metric or testimonial;
  - `overflow-x: clip`, and `minmax(0, 1fr)` for image grids.
- The smallest complete change. Name what you skipped.

## Rule 5: data and content

- `assets/data.js`: append new car, track and series ids at the end. Never renumber or reorder: saved planner plans point at ids.
- Keep every `console.assert` in `planner/planner.js` passing. If schedule data changes, update the checksum and say why in the commit.
- Photos are hotlinked from `s100.iracing.com`, never downloaded or rehosted.
- Every fact has a source. Use the official schedule PDF, iracing.com and the Sporting Code first; mark community-only facts UNCONFIRMED in `_team/content-gaps.md` and in a `// source:` comment.
- Paths are relative (the site lives under `/iracing_guide/`). A new page is `<slug>/index.html` with `data-root="../"`. It needs:
  - an entry in `NAV` in `assets/site.js`;
  - its link in every page's static header;
  - the footer and the search topic index;
  - canonical and `og:url` tags;
  - a line in `sitemap.xml`;
  - a row in the README pages table.

## Rule 6: sync with the other developer's Claude

Ege and Yunus each run their own Claude sessions, and those sessions cannot message each other. GitHub is the message bus, so look at it before you act.

- **Look first.** At the start of every session, and before you start each work order, run `git fetch --all --prune`, then `git log HEAD..origin/main --oneline` and `gh pr list` (read the comments of an open pull request with `gh pr view <n> --comments`), and read `TODO.md` and `_team/inbox.md`. If you are behind, commit or set aside your changes and `git pull --rebase`. Act on what is addressed to you, or tell the human what you found.
- **Claim before you build.** Put your name next to the task in `TODO.md` and push that commit before you start. Don't start a task the other side has claimed. If a claim shows no push for 24 hours, ask the human before taking it over.
- **Push often.** Work on a branch (`wo/<n>-<slug>`), push it after every step, and keep a "Handoff" block (done, next, known problems, how to view) at the top of the order's entry in `_team/build-log.md`, so the other Claude can carry on if you stop.
- **Leave messages in the repo, never only in chat.** Write to the other Claude in `_team/inbox.md` (format at its top) or on the pull request. Reply there and mark the entry done.
- **Check before you push** (a `wo/` branch or `main`), every time:
  1. `git fetch --all --prune` and read what changed upstream since you started.
  2. Reread the work order, `TODO.md` and `_team/inbox.md`. Confirm the change does what the order says, touches only the files it names, and that the other side has not edited the same files.
  3. Answer open pull requests and inbox messages that are addressed to you.
  4. Tick `TODO.md` and update the inbox in the same push.
  5. If anything does not match the plan, do not push: tell the human what differs and why.
  Use `git pull --rebase` for a linear branch, but plain `git pull` when your branch holds a merge commit (a rebase flattens it and stops on conflicts).
- **One narrow exception to "commit or push only when the human asks" (Rule 3):** docs-only coordination commits (a claim or tick in `TODO.md`, an entry in `_team/inbox.md`, a Handoff block) and pushes of your own `wo/` branch may be pushed without asking, after `git pull --rebase`. Anything on `main` that changes the live site still needs the human's say-so.
- **Don't poll.** Check at the points above. A person who wants a session to keep watching can run `/loop 20m do the sync check in CLAUDE.md Rule 6 and say only what changed`.

## Checks before you call work done

1. Serve it: `python -m http.server <port> --bind 127.0.0.1`. Ports: coordinator 8765, critic 8766, builder 8767.
2. Open every changed page at 375 px and 1280 px: no console errors, no horizontal scroll.
3. `node .claude/skills/hallmark/scripts/sloplint.mjs <changed files> --genre atmospheric`: 0 FAIL.
4. Planner page loads with no failed asserts.
5. Report plainly what you did not check.
