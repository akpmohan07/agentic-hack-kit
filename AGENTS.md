# AGENTS.md: hackathon build rules

You are building a **demo-able prototype in about 2 hours**. A working demo beats completeness. The human owns the problem, the scenarios and the final judgement. You own everything in between.

## Start here
- New problem → run the `hack` skill (`$hack <problem>`). It drives the whole flow and has exactly two human checkpoints.
- Build frozen → run the `demo` skill (`$demo`).

## Layout
- `app/`: Next.js (App Router, TypeScript, Tailwind). Run with `cd app && npm run dev` on port 3000.
- `app/data/seed.json`: fixed demo data. Use it via `app/lib/data.ts`. No randomness.
- `app/lib/ai.ts`: the **only** way to call a model. It falls back to `app/fixtures/ai/<key>.json`, so the demo never depends on wifi.
- `app/e2e/`: Playwright tests. Run with `cd app && npx playwright test`.
- `SPEC.md`: what to build (goals and skip list). Your source of truth.
- `RULINGS.md`: decisions you made without asking.
- `.holdout/`: hidden acceptance scenarios. **Builders never read this.** Only the `qa` agent does.

## Rules
1. **Done when:** every task has a one-line "done when". If you can't write one, the spec is unclear: log a ruling and narrow it.
2. **Rulings, not stalls:** decide small ambiguities yourself. Append `Ruling: <what> — <why> — <cost if wrong>` to `RULINGS.md` and keep going.
3. **Evidence before claims:** never say done, passing or fixed without running the check in this turn (`verification-before-completion`). `npm run build` must exit 0 before every commit.
4. **Skip list is law:** no auth, payments, real email, migrations, i18n or mobile polish unless `SPEC.md` asks for it.
5. **Small steps:** one vertical slice per scenario. Commit after each verified slice.
6. **No hardcoding** results to pass a check. Build the general behaviour.
7. **Next.js 16 differs from your training data.** Check `app/node_modules/next/dist/docs/` before using an API you're unsure of.
8. **Offline-safe build:** never use `next/font/google` or other build-time downloads. For a custom font, save its `.woff2` in `app/app/fonts/` and use `next/font/local`.

## Git (pre-authorised for this repo)
- Commit and push to `main` after each verified slice. No branches or PRs while working solo.
- Commit messages: `spec: …`, `slice N: <goal> (Closes #<issue>)`, `design: …`, `qa: …`, `demo: …`.
- Labels: only ones that already exist (`enhancement`, `bug`).
- Never commit `.env*` (except `.env.example`) or `.holdout/`. The repo is public.

## Sandbox and network (Codex)
- `gh`, `git push` and `npm install` need network and the macOS keychain, which the sandbox blocks. Inside the sandbox `gh` falsely reports "token invalid".
- Run those commands **with escalated permissions straight away**. Don't retry them in the sandbox, and never skip the git flow because of it.
- When asking for approval, request a reusable prefix (`gh issue`, `gh repo`, `git push`) so the human approves once per session.
- The sandbox also blocks binding ports and starting worker processes, so **`npm run build`, `npm run dev` and `npx playwright test` must be escalated too** (prefixes `npm run`, `npx playwright`).
- File edits and `git commit` run inside the sandbox.

## When to stop and ask the human
Only for: a destructive or irreversible action, a needed secret, a plan so broken that every path is a guess, or time running out with a scenario still failing.
