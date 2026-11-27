# AGENTS.md: hackathon build rules

You are building a **working production app, deployed at a live URL, in about 2 hours**. A working demo beats completeness. The human owns the problem, the scenarios, the plan approval and the final judgement. You own everything in between.

## Start here
- New problem → run the `hack` skill (`$hack <problem>`). It drives the whole flow and has exactly two human checkpoints.
- Build frozen → run the `demo` skill (`$demo`).

## Layout
- `SPEC.md`: what to build (goals and rules, demo flow, architecture, stack, hosting, skip list), plus the run command and live URL. Your source of truth.
- `app/`: the application. It starts as a ready-to-run Next.js + Tailwind template. That template is **one option, not the default**: the Plan phase picks the stack from the problem, and `app/` is replaced if another stack fits better.
- `qa/`: stack-neutral browser tests (Playwright). Runs against `BASE_URL`, either the local app or the live URL. Use `cd qa && BASE_URL=<url> npx playwright test`.
- `RULINGS.md`: decisions you made without asking.
- `.holdout/`: hidden acceptance scenarios. **Builders never read this.** Only the `qa` agent does.

## Rules
1. **Done when:** every task has a one-line "done when". If you can't write one, the spec is unclear: log a ruling and narrow it.
2. **Rulings, not stalls:** decide small ambiguities yourself. Append `Ruling: <what> — <why> — <cost if wrong>` to `RULINGS.md` and keep going. Every slice logs at least one line.
3. **Evidence before claims:** never say done, passing or fixed without running the check in this turn (`verification-before-completion`). The app's build or start command must succeed before every commit.
4. **Reuse first:** install an existing library, template or API before writing your own. Choose by evidence (stars, recent activity, downloads, licence), not by habit.
5. **Skip list is law:** no auth, payments, real email, migrations, i18n or mobile polish unless `SPEC.md` asks for it.
6. **Small steps:** one vertical slice per scenario. Commit after each verified slice. Deploy after slice 1, then redeploy after each later slice.
7. **No hardcoding** results to pass a check. Build the general behaviour.
8. **Demo-safe AI:** every model call has a saved-response fallback, so a slow or failing API can't break the live demo. Keep keys in `.env`/`.env.local` and the hosting service's secrets, never in code.
9. **Fixed seed data:** realistic, at least 5 items, no randomness.
10. **Offline-safe build:** no build-time downloads such as `next/font/google`. Bundle fonts and assets locally.
11. **Framework drift:** libraries may have changed since your training data. Check the installed docs (for Next.js: `app/node_modules/next/dist/docs/`) before using an API you're unsure of.

## Git (pre-authorised for this repo)
- Commit and push to `main` after each verified slice. No branches or PRs while working solo.
- Commit messages: `spec: …`, `slice N: <goal> (Closes #<issue>)`, `design: …`, `qa: …`, `demo: …`.
- Create issues one at a time, in scenario order.
- Labels: only ones that already exist (`enhancement`, `bug`).
- Never commit `.env*` (except `.env.example`) or `.holdout/`. The repo is public.

## Team mode (when `TEAM.md` exists)
Several people build together, each through their own agent. The **driver** runs `$hack`; teammates run `$join`.

**Communication: GitHub is the shared channel between agents.**
- Each scenario has one issue, and the issue thread is that scenario's channel. Agents post status there with these prefixes:
  `🟡 started` · `🟢 progress` (at least every 15 min) · `🔶 need` (a contract or shared-file change, or a question) · `🔵 PR ready` · `🔴 blocked`.
- Before starting work, and before each commit, read new comments on your issue and any 🔶 replies (`gh issue view <n> --comments`).
- Humans talk in person or in chat. Decisions made there get posted on the issue by an agent, so the other agents see them.

**Ownership: prevent conflicts, don't fix them later.**
- `TEAM.md` lists the paths each person owns. Edit only your own paths.
- The shared core (seed data, types/schema, AI wrapper, layout, **contracts**) belongs to the driver and is built first. Teammates build on the contracts and ask for changes with 🔶; they never change them directly.
- `RULINGS.md` is written only by the driver. Teammates put their rulings in the PR description.

**Branches and merging**
- The driver commits on `main`. Teammates work on `feat/scenario-N` and hand in through PRs with `Closes #N`.
- Before opening or updating a PR: `git fetch && git rebase origin/main`, then verify again.
- Only the driver's agent merges, in scenario order, with `gh pr merge --squash --delete-branch`. Only `main` gets deployed.

**Conflict resolution**
1. **Git conflict in your own files:** resolve it yourself, keeping both intents, then verify.
2. **Git conflict in someone else's files:** keep their version, then post 🔶 on your issue describing what you dropped.
3. **Contract or design disagreement:** post 🔶 with the options. The driver's agent decides, logs a ruling and replies on the issue. Everyone follows that decision. Humans can overrule.
4. **A teammate goes silent for 20 min:** the driver pings them on their issue. After 30 min, the driver's human decides whether to cut the scenario or reassign it.

## Sandbox and network (Codex)
- Network, the macOS keychain, ports and browsers are blocked inside the sandbox. Inside it, `gh` falsely reports "token invalid".
- Run these **with escalated permissions straight away**, and never skip a step because the sandbox blocked it: `gh`, `git push`, package installs, dev servers, deploy CLIs, `npx playwright`.
- When asking for approval, request a reusable prefix (`gh issue`, `git push`, `npx playwright`, …) so the human approves once per session.
- File edits, `git commit` and offline builds run inside the sandbox.

## When to stop and ask the human
Only for: a destructive or irreversible action, a needed secret or hosting login, a plan so broken that every path is a guess, or time running out with a scenario still failing.
