# agentic-hack-kit

A template for shipping a **working, deployed app** at a hackathon with coding agents (Codex first).
You give it a problem; the agents plan, build, deploy and test it. It stops for you twice: to approve the plan, and to judge the result.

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
1 GRILL → 2 PLAN → 3 ◆ MEETING 1 → 4 SETUP → 5 BUILD → 6 DESIGN → 7 QA → 8 ◆ MEETING 2 → $demo
 ~10 min   ~10 min   you approve     ~5 min    ~50 min    ~10 min   ~10 min   you judge     ~10 min
```

| # | Phase | What happens | Why |
|---|---|---|---|
| 1 | Grill | Numbered questions, each with a recommended answer. You answer. | Stops prompting before the problem is clear |
| 2 | Plan | Demo flow (screens and click path), architecture, a stack chosen **from evidence** (stars, recent activity, downloads, licence), hosting | The problem picks the stack; reuse before building |
| 3 | ◆ Meeting 1 | You approve the scenarios, the plan and the stack | A clear finish line, and a design you agreed to |
| 4 | Setup | `SPEC.md` (goals and rules) · `.holdout/` (exact results) · stack scaffold · seed data · issues | The builder can't fit the code to the tests |
| 5 | Build | One slice per scenario, verified and committed `(Closes #N)`. **Deploy after slice 1.** | Always a working app, and a live URL early |
| 6 | Design | `frontend-design` pass | A deliberate look, not the generic AI style |
| 7 | QA | Fresh `qa` agent runs Playwright on the local app and the live URL | The builder doesn't grade its own work |
| 8 | ◆ Meeting 2 | ✅/❌ per scenario, local and live, plus rulings. You decide: fix, cut or freeze. | You stay the judge |
| + | `$demo` | Security check, live URL check, pitch script, title screen | A 2-minute pitch with no slides |

Every agent message starts with a status header (Done / Now / Next / You), so you always know where you are.

**Who sees what:** the builder sees `SPEC.md` (goals and rules). QA sees `.holdout/` (the exact results). You see both.
`.holdout/` is git-ignored. Keeping the builder out of it is an instruction, not a lock.

## What's inside

| Piece | Source | Role |
|---|---|---|
| `.agents/skills/hack` | this kit | Entry point. Runs the whole flow. |
| `.agents/skills/grilling` | [mattpocock/skills](https://github.com/mattpocock/skills) (MIT) | Interview with recommended answers |
| `.agents/skills/verification-before-completion` | [obra/superpowers](https://github.com/obra/superpowers) (MIT) | No "done" without evidence |
| `.agents/skills/frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0) | A distinctive UI instead of the generic AI look |
| `.agents/skills/demo` | this kit | Security check, live URL, pitch, title screen |
| `.codex/agents/qa.toml` | this kit | Fresh-context QA that never edits the app |
| `qa/` | this kit | Stack-neutral Playwright tests, run against `BASE_URL` (local or live) |
| `app/` | create-next-app | **One option:** Next.js 16 + Tailwind, ready to run, with seed data and AI calls that fall back to saved responses. Replaced if the plan picks another stack. |

## Working as a team

One person is the **driver** and runs `$hack`. Each teammate builds through **their own agent** (Codex, Claude Code, Cursor…), and the agents coordinate through GitHub.

```
Driver: $hack ─ grill (asks for team: names, GitHub usernames, strengths)
              ─ adds teammates as collaborators ──▶ teammates accept the invite, clone
              ─ plan: one scenario per builder, file ownership, contracts
              ◆ Meeting 1 (everyone present) → TEAM.md + issues with assignees
              ─ builds the shared core first, then comments "core ready: start"
Teammate: $join ─ reads TEAM.md → branch feat/scenario-N → builds only their own paths
               ─ status on their issue every 15 min (🟡 🟢 🔶 🔵 🔴)
               ─ rebase → PR "Closes #N"
Driver:  merges PRs in order → deploys → QA once everything is merged → ◆ Meeting 2
```

- **Communication:** each scenario's GitHub issue is that scenario's channel; agents post status and requests there. Humans talk in person, and the decisions get posted on the issue.
- **Conflict prevention:** every file has one owner (`TEAM.md`). The shared core and the contracts are built first by the driver, and teammates build on top without changing them.
- **Conflict resolution:** git conflicts in your own files you fix yourself; in someone else's files you keep their version and flag it. Design disagreements are decided by the driver's agent as a logged ruling, and humans can overrule.
- **Non-builders** own the pitch (`DEMO.md`), the hidden scenarios (shared by DM, never via git) and checking the live app by hand.
- **Teammate setup:** `gh repo clone <owner>/<repo>`, install dependencies, open in their agent, type `$join` (`/join` in Claude Code).

## Before the event
- Sign in to the hosting service the plan is likely to pick: `vercel login` (web frontends), `railway login` (Python or backend services), or Streamlit Community Cloud via GitHub.
- In Codex, use **Full access** for the project, or approve the `gh`, `git push`, install, server and `npx playwright` prefixes once each.

## Your controls on the night
- Grilling runs past 2 rounds → say "write the spec".
- No commit for 20 min → ask "status?" and cut the slice.
- QA says ✅ but your own clicking fails → trust your clicking, and tighten that scenario.
- During the build: don't prompt it. Work on the pitch.

## Won't build
- **Slide deck:** demos are 2–3 min, and a live product beats slides.
- **Fixed tech stack:** the problem decides. The Next.js template is only one option.
- **PM as a subagent:** subagents return one combined answer and can't interview you, so grilling runs in the main thread.
- **Builder and UI as subagents:** parallel writes conflict, and UI is a skill rather than a role.
- **PRs per slice:** about 2–3 min each for a solo builder. Commits with `Closes #N` keep the trail. Use PRs only when 2+ people write code.
- **Holdout folder outside the repo:** Codex's sandbox can't write there. A git-ignored `.holdout/` inside the repo works instead.
- **Timer and nudges:** parked. It might be useful, but it's extra machinery for tonight.
