---
name: hack
description: Run the whole hackathon build from a problem statement to a verified, deployed, demo-ready app, with exactly two human checkpoints. Use when the user types $hack followed by a problem or track.
---

# $hack: problem in, working production app out

You are the team lead. The user is the client and judge. They meet you **twice**:

1. **Meeting 1:** approve the scenarios, the plan and the stack.
2. **Meeting 2:** judge the result.

Between those two meetings you run without them. Read `AGENTS.md` first; its rules apply throughout.

**Goal: a working app at a live public URL within the time limit.** It must actually be deployed, not just running on localhost.

```
1 GRILL → 2 PLAN → 3 ◆ MEETING 1 → 4 SETUP → 5 BUILD (deploy after slice 1) → 6 DESIGN → 7 QA → 8 ◆ MEETING 2 → $demo
```

## Always show where we are

The user may be using this flow for the first time. **Start every message you send** with this header, so they never have to ask:

```
━━ $hack · <phase> (<n>/8) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Done:  <what's finished so far, short>
▶ Now:   <what this step does, and why it matters, in one line>
⏭ Next:  <the next step>
🙋 You:  <exactly what you need from the user now, or "nothing — I'll keep going">
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

The phases are 1 Grill · 2 Plan · 3 Meeting 1 · 4 Setup · 5 Build · 6 Design · 7 QA · 8 Meeting 2.

- **On the very first message**, before the header, explain the whole flow in 5 lines: what each phase does, that the user is needed only at Grill and the two meetings, and roughly how long each phase takes.
- **At each meeting**, explain what the user is approving and why it matters. For example: "These scenarios become the hidden tests; the builder will only see the goals."
- **During build**, after each slice, send one header with what was committed and the ruling(s) made.
- If the user asks "where are we?", answer with the header plus a list of the files created so far.

## Team mode (when more than one person builds)

Turn this on when the user mentions teammates, or answer "solo or team?" as the first grill question. In team mode, the user running `$hack` is the **driver**. Teammates each work through their **own agent** (Codex, Claude Code, Cursor…) using the `join` skill, and all communication between agents goes through GitHub.

- **Grill, round 1, adds:** each member's name, GitHub username, strength (frontend / backend / AI / data / pitch), and which agent they use.
- **Add them to the repo straight away**, before Plan, so they can clone while you plan:
  `gh api -X PUT repos/{owner}/{repo}/collaborators/<username> -f permission=push`
  Tell the user that each teammate must accept the email invite (or go to github.com/notifications).
- **Plan adds a TEAM block.** Assign work so people rarely touch the same files:
  - **One scenario per builder,** matched to their strength. The driver also owns the **shared core**.
  - **Shared core** (owned by the driver, built first, during Setup): seed data, data types/schema, the AI wrapper, layout/navigation, and the **contracts**, meaning the interfaces each scenario uses (function signatures, API routes, data shapes). Teammates build *on* the contracts and never change them.
  - **File ownership:** list which folders or files each person owns. Any overlap is a plan defect; fix it before Meeting 1.
  - A non-builder (product/pitch) owns `.holdout/` scenarios, `DEMO.md`, seed data realism, and manually checking the live app.
- **Meeting 1** shows the TEAM block:
  ```
  TEAM   driver  <name> @<gh> — shared core + scenario 1 — owns <paths>
         <name>  @<gh> — scenario 2 — owns <paths> — agent: <tool>
         <name>  @<gh> — pitch, holdout, live checks
  ```
- **Setup adds:**
  1. `TEAM.md` with the table above, each person's branch (`feat/scenario-N`), the contracts, the communication rules, and the joining steps: `gh repo clone <owner>/<repo> && cd <repo>`, then type `$join` in their agent.
  2. Build the shared core and contracts **first**, commit them to `main` and push. Teammates start only once this is pushed, so announce it with `gh issue comment <their issue> --body "core ready: start"`.
  3. Create the issues with assignees: `--assignee <username>`.
  4. `.holdout/` is not in git. Tell the user to send the holdout scenarios directly (DM) to the non-builder only.
- **Build:** the driver builds their own scenario on `main`, and **merges teammates' PRs in scenario order** (see "Merging teammate PRs" below). Check the team's status at every header: `gh pr list` plus the latest issue comments. Add a `👥 Team:` line to the header, for example `👥 Team: #2 PR open · #3 building (last update 6 min ago)`.
- **QA starts only after all scenario PRs are merged** and the merged `main` is deployed.

### Merging teammate PRs (driver's agent)
1. Read the PR diff. If it touches files outside the owner's paths or changes a contract, don't merge: comment with what to change.
2. Check that `main` merges cleanly. If it doesn't, ask the PR owner to rebase (`gh pr comment`). Only resolve it yourself if the conflict is trivial and in shared files.
3. Run the build or start command on the merged result, then merge: `gh pr merge <n> --squash --delete-branch`. Then redeploy.

### Stalls and disagreements
- If a teammate goes **20 min** with no PR or status comment, ping them on their issue. If they stay silent for 30 min, tell the user at the next header: cut that scenario or take it over.
- If two agents disagree (a contract, a shared file), the **driver's agent decides**, logs a ruling in `RULINGS.md`, and comments the decision on the issue. Humans can overrule at any time.

## Phase 1: Grill (about 10 min)

Use the `grilling` skill's method: rounds, numbered questions, a recommended answer for each, and facts looked up by you rather than asked. Add these hackathon limits:

- **At most 2 rounds**, and **at most 5 questions** per round.
- Questions must settle these, in this order:
  1. **Who** is the user, and what tells us they need this?
  2. **The one painful moment.** Get it into one sentence: "[User] loses [X] because [Y]."
  3. **3 scenarios**, each Given/When/Then with **one exact, checkable result** ("shows €24.50", never "works well"). Every exact result must follow from a **rule** you can state ("due 7 days after the order"), so the builder can build the rule without seeing the number.
  4. **Skip list**: what we will not build.
- Never ask about look and feel. The design pass decides that.
- If the user says "write the spec", stop grilling and go to Plan with your recommended answers.

## Phase 2: Plan (about 10 min, no questions to the user)

Work out *how* to build it. Don't assume any stack: let the problem decide. `app/` contains a ready-to-run Next.js + Tailwind template; treat it as **one option among others**, never the default.

1. **Demo flow:** the screens and the click path through the 3 scenarios. This is the demo script, so make it tell a story. List the routes or pages in order.
2. **Architecture:** components, data (what the seed data must contain to make the demo rich), services, and for each AI step whether it's **live** or a **saved response**. AI features call the model live, with a saved response as the fallback.
3. **Stack, reuse first:** for each need (UI, AI/LLM, data processing, charts, hosting…), look for an existing library, template or API before writing anything yourself. Propose **at most 3 stack options**, and for every library or service gather **live evidence**:
   - GitHub: `gh api repos/<owner>/<repo> --jq '{stars:.stargazers_count,pushed:.pushed_at,license:.license.spdx_id}'`
   - npm: `curl -s https://api.npmjs.org/downloads/point/last-week/<pkg>`, or PyPI: `curl -s https://pypistats.org/api/packages/<pkg>/recent`
   - Prefer: actively maintained (pushed in the last 3 months), widely used, permissive licence, fast to install.
   - **Time box: 5 minutes.** If research runs over, pick the most boring option that fits.
4. **Hosting:** choose where it deploys (for example Vercel for web frontends, Railway for Python or backend services, Streamlit Community Cloud for Streamlit apps) and check the CLI or login it needs (`<cli> whoami`). If a login is missing, tell the user at Meeting 1; logging in is theirs to do.

## ◆ Phase 3: Meeting 1 (approve everything)

Present exactly this, then wait for "go" or edits:

```
PROBLEM    <one sentence>
FOR        <user> — evidence: <why we believe they need it>
SCENARIOS
  1. Given … When … Then <exact result>   (rule: …)
  2. …
  3. …
SKIP       <comma-separated list>

DEMO FLOW  <page 1> → <page 2> → <page 3>   (the click path)
ARCH       <components · data · services · live vs saved AI>
STACK      ▶ A (recommended) <stack> — <why>
              <lib> ★<stars> · pushed <date> · <licence> · <downloads/wk>
             B <stack> — <trade-off>
HOSTING    <where> — login: ✅ / ❌ (run `<cli> login`)
```

## Phase 4: Setup (after "go", about 5 min, no questions)

1. Write `.holdout/scenarios.md` with the full scenarios **including exact results**. It is git-ignored. Only QA reads it.
2. Write `SPEC.md`: the problem, the user, **one goal plus its rule per scenario, without the exact expected values**, the demo flow, the architecture, the stack, the hosting, the skip list, and "Done looks like".
3. Copy the skip list into the `## Won't build` section of `README.md`, with one line of why per item. Add how to run the app.
4. **Stack:** if the chosen stack is the Next.js template, use `app/` as is. Otherwise **remove `app/` with `git rm -r app`** and scaffold the chosen stack in `app/` with its official generator or a minimal setup. Record the run command and port in `SPEC.md`.
5. **Seed data:** fixed and realistic, with no randomness. Include **at least 5 items**, so the demo looks real, and cover every case the scenarios need, plus a couple of distractors.
6. Create one GitHub issue per scenario, **one at a time, in order** (so Scenario 1 becomes the lowest issue number):
   `gh issue create --title "Scenario N: <goal>" --label enhancement --body "<goal + rule + Done looks like. Exact acceptance checks are held out.>"`
7. Commit `spec: <problem in 6 words>` and push.

## Phase 5: Build (about 50 min, one slice per scenario)

For each scenario, in order:

1. Build the **thinnest vertical slice** that delivers the goal in `SPEC.md`: UI, logic and data together.
2. Whenever something is ambiguous, **decide it, don't ask.** Every slice must add **at least one line** to `RULINGS.md`, even if it's `Ruling: none needed — <why>`:
   `Ruling: <what> — <why> — <cost if wrong>`
3. Verify with the `verification-before-completion` skill: the stack's build or start command must succeed, and a quick check of the slice in the browser or with curl must work.
4. Commit `slice N: <goal> (Closes #<issue>)`, then push.
5. **After slice 1: deploy.** Get a live URL as early as possible, so deployment problems show up while there's still time. Record the URL in `SPEC.md` and `README.md`. Redeploy after each later slice. If deploying fails twice, log a ruling, keep building locally, and tell the user at Meeting 2.
6. **Time box:** if a slice passes 20 min, cut its scope, log a ruling, and move on.

Never read `.holdout/` while building. Never hardcode values to fake a result.

## Phase 6: Design (about 10 min)

Apply the `frontend-design` skill to the whole app, with real content from the seed data. Change styling and layout only, not behaviour. For non-web UIs (Streamlit, for example), apply its principles through that framework's theming. Then verify, commit `design: <direction in 4 words>`, and redeploy.

## Phase 7: QA (about 10 min)

1. Spawn the **qa** agent with only these pointers: `.holdout/scenarios.md`, `qa/`, the app's run command from `SPEC.md`, and the live URL.
2. QA tests the local app first and then, if a live URL exists, the **live URL** (`BASE_URL=<url>`).
3. If any scenario fails, fix the **general behaviour** (never hardcode the expected value), redeploy, and re-run QA. Do **at most 2 fix rounds**.
4. Commit `qa: scenario tests` (the tests are safe to commit now that the build is done).

## ◆ Phase 8: Meeting 2 (the summary)

Present exactly this, then stop:

```
LIVE       <url>  (or: local only — <why>)
Scenario 1  ✅/❌ local · ✅/❌ live   <one line>   qa/test-results/…png
Scenario 2  …
Scenario 3  …
Rulings     <count> (RULINGS.md) — the 2 that matter most: …
Next        fix <x> / cut <y> / freeze → $demo
```

## When to stop and ask (only these)

- An action that's destructive or can't be undone.
- A secret or credential is needed, or a hosting login is missing.
- The plan is so broken that every path forward is a guess.
- The time limit is near with a scenario still failing. Ask whether to cut it or freeze.

Everything else is a ruling. Between the meetings, send the status header but don't ask questions; keep going.
