# agentic-hack-kit

A template for building a demo-ready prototype at a hackathon with coding agents (Codex first).
You give it a problem, and a contractor-style crew builds it. It stops for you twice: to approve the spec, and to judge the result.

## Use it

```bash
scripts/new-project.sh <name>          # copies the kit to ~/Workspace/Projects/<name>, git init, public GitHub repo
scripts/new-project.sh <name> --local  # same, without GitHub
```
Open the new folder in Codex, then type:
```
$hack <track + problem in one or two sentences>
```

## The flow

```
GRILL (≤2 rounds) → ◆ MEETING 1 → SETUP → BUILD (slice per scenario) → DESIGN → QA (≤2 fix rounds) → ◆ MEETING 2 → $demo
   ~10 min           you approve   3 min      ~60 min                     ~10 min   ~10 min              you judge     ~10 min
```

| Phase | What happens | What appears |
|---|---|---|
| Grill | Numbered questions, each with a recommended answer. You answer. | |
| ◆ Meeting 1 | You approve the problem, the 3 scenarios and the skip list. | |
| Setup | Specs, seed data, issues | `SPEC.md` (goals) · `.holdout/scenarios.md` (exact checks) · 3 GitHub issues · README "Won't build" |
| Build | One slice per scenario, verified, committed `(Closes #N)` | Commits · `RULINGS.md` |
| Design | `frontend-design` pass | A deliberate look, not the generic AI style |
| QA | Fresh `qa` agent runs Playwright against the hidden scenarios | `app/e2e/scenario-N.spec.ts` · screenshots |
| ◆ Meeting 2 | ✅/❌ per scenario, rulings. You decide: fix, cut or freeze. | |
| `$demo` | Security check, pitch script, title screen | `DEMO.md` · `/pitch` |

**Who sees what:** the builder sees `SPEC.md` (goals only). QA sees `.holdout/` (the exact results). You see both.
`.holdout/` lives inside the project, because Codex's sandbox only writes there, but it's git-ignored. Keeping the builder out of it is an instruction, not a lock.

## What's inside

| Piece | Source | Role |
|---|---|---|
| `.agents/skills/hack` | this kit | Entry point. Runs the whole flow. |
| `.agents/skills/grilling` | [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) | Interview with recommended answers |
| `.agents/skills/verification-before-completion` | [obra/superpowers](https://github.com/obra/superpowers) (MIT) | No "done" without evidence |
| `.agents/skills/frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0) | A distinctive UI instead of the generic AI look |
| `.agents/skills/demo` | this kit | Pitch, title screen, security check |
| `.codex/agents/qa.toml` | this kit | Fresh-context QA that never edits the app |
| `app/` | create-next-app | Next.js 16 + Tailwind + Playwright, fixed seed data, `lib/ai.ts` falls back to saved responses |

## Your controls on the night
- Grilling runs past 2 rounds → say "write the spec".
- No commit for 25 min → ask "status?" and cut the slice.
- QA says ✅ but your own clicking fails → trust your clicking, and tighten that scenario.
- During the build: don't prompt it. Work on the pitch.

## Won't build
- **Slide deck:** demos are 2–3 min, and a live product beats slides.
- **PM as a subagent:** subagents return one combined answer and can't interview you, so grilling runs in the main thread.
- **Builder and UI as subagents:** parallel writes conflict, and UI is a skill rather than a role.
- **PRs per slice:** about 2–3 min each for a solo builder. Commits with `Closes #N` keep the trail. Use PRs only when 2+ people write code.
- **Holdout folder outside the repo:** Codex's sandbox can't write there. A git-ignored `.holdout/` inside the repo works instead.
- **Playwright MCP:** `@playwright/test` from the shell does the same job without extra config.
