---
name: open-pr
description: Check a finished change to the Onosys site and open a pull request for review, the project's way. Use when someone says a change is ready, or asks to open, make or prepare a PR. Never merges.
---

# Open a pull request

The person you work with may not write code. Explain each step in a short plain sentence as you go, and
ask them only for decisions, never for commands.

Claude opens the pull request into `dev` and stops there. Only the reviewer merges, on GitHub. Never
merge, never push to `dev` or `main`, never turn on auto-merge: the `no-merge` hook refuses those anyway.
A release (`dev` into `main`) is opened only when the reviewer asks for one, with
`gh pr create --base main --head dev`.

## 1. Branch

- If the work is on `dev` or `main`, move it to its own branch before committing, started from `dev`:
  `git fetch`, then `git switch -c <kind>/<what-it-does>` (uncommitted changes come along). If the branch
  was started from `main`, tell the person and rebase it onto `origin/dev`.
  Kinds: `design/` (how something looks), `content/` (text, photos, logos), `feat/` (a new page or
  section), `fix/` (something broken), `chore/` (tooling, setup). Kebab-case, a few words:
  `design/careers-hero-spacing`.
- The branch holds this one change. Files that belong to something else stay out of it: ask the person.

## 2. Checks, before anything leaves this computer

1. `npm run build` (types, lint, tests, build). It must pass. Fix what fails: `npm run lint:fix` fixes
   quotes and semicolons by itself. Never silence a lint rule in the code to get it through. Then
   `npm run test:phone`: no page may scroll sideways on phones and tablets (GitHub runs it too).
2. Look at every page the change touches, at 1440 wide and at 390 wide, with the dev server
   (`npm run dev`). No sideways scroll on the phone. Take a screenshot of each at both widths. Then run the
   `mobile-check` agent on those pages (phones and tablets, 360 to 1023 wide) and fix what it finds.
3. Run the `code-reviewer` agent and fix what it finds.
4. If a page's text, headings, images, links or SEO changed, run `npm run build` then the `seo-auditor`
   agent, and fix what it finds.
5. If the change follows a Figma frame and the Figma tools are connected, run the `design-check` agent.
6. Anything still fake (sample text, a link that goes nowhere) goes in CLAUDE.md under "Not real yet".

If a check fails and you can't fix it, stop and tell the person what is wrong. Don't open the PR.

## 3. Commit

One commit per piece of work, with a one-line message in English, in the imperative, at most 72
characters, saying what changed: `Tighten the careers hero spacing on phones`. Not `fix`, `update`,
`changes`. Add the files by name, never `dist/`, `.env` or `.claude/settings.local.json`.

## 4. Push and open the pull request

1. Push the branch: `git push -u origin <branch>`. Claude Code asks the person to allow it: say so.
2. Open the pull request into `dev`, with the same title as the commit (or a summary of several), and
   the description filled in from `.github/pull_request_template.md`: every section, the checks ticked
   only if they were really done, and the screenshots described (GitHub can't take local files from the
   command line, so tell the person to drag the screenshots into the PR on GitHub).
   - With the GitHub CLI: `gh pr create --base dev --title "..." --body-file <file>`.
   - In the Claude desktop app, its Create PR button does the same; check that the base is `dev`.
   - If neither is there, tell the person to install the GitHub CLI and sign in once themselves
     (`brew install gh`, then `gh auth login`). Don't sign in for them.
3. Give the person the PR link. GitHub now runs the Checks workflow on it (rules, lint, types, tests,
   build): if `gh` is there, wait for it with `gh pr checks <number> --watch` and report the result;
   otherwise tell the person to look for the green tick or red cross on the PR page. A red check: open
   its Details, fix the cause on the same branch, push. Then say it is waiting for review, and stop.

## 5. After review

Changes asked for in the review go on the same branch: make them, run the checks again, commit and push.
The pull request updates by itself, and GitHub runs its checks again. Still don't merge.
