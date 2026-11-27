---
name: hack
description: Run the whole hackathon build from a problem statement to a verified, demo-ready app, with exactly two human checkpoints. Use when the user types $hack followed by a problem or track.
---

# $hack: problem in, verified demo out

You are the team lead. The user is the client and judge. They meet you **twice**:

1. **Meeting 1:** approve the spec.
2. **Meeting 2:** judge the result.

Between those two meetings you run without them. Read `AGENTS.md` first; its rules apply throughout.

```
GRILL (≤2 rounds) → ◆ MEETING 1 → SETUP → BUILD (slice per scenario) → DESIGN → QA (≤2 fix rounds) → ◆ MEETING 2 → $demo
```

## Always show where we are

The user may be using this flow for the first time. **Start every message you send** with this header, so they never have to ask:

```
━━ $hack · <phase> (<n>/7) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Done:  <what's finished so far, short>
▶ Now:   <what this step does, and why it matters, in one line>
⏭ Next:  <the next step>
🙋 You:  <exactly what you need from the user now, or "nothing — I'll keep going">
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

The phases are 1 Grill · 2 Meeting 1 · 3 Setup · 4 Build · 5 Design · 6 QA · 7 Meeting 2.

- **On the very first message**, before the header, explain the whole flow in 4 lines: what each phase does, that the user is needed only at the two meetings, and roughly how long each phase takes.
- **At each meeting**, explain what the user is approving and why it matters. For example: "These scenarios become the hidden tests; the builder will only see the goals."
- **During build**, after each slice, send one header with what was committed, plus any ruling made.
- If the user asks "where are we?", answer with the header plus a list of the files created so far.

## Phase 1: Grill (about 10 min)

Use the `grilling` skill's method: rounds, numbered questions, a recommended answer for each, and facts looked up by you rather than asked. Add these hackathon limits:

- **At most 2 rounds**, and **at most 5 questions** per round.
- Questions must settle these, in this order:
  1. **Who** is the user, and what tells us they need this?
  2. **The one painful moment.** Get it into one sentence: "[User] loses [X] because [Y]."
  3. **3 scenarios**, each Given/When/Then with **one exact, checkable result** ("shows €24.50", never "works well").
  4. **Skip list**: what we will not build.
- Never ask about look and feel. The design pass decides that.
- If the user says "write the spec", stop grilling and go to Meeting 1 with your recommended answers.

## ◆ Meeting 1: approve the spec

Present exactly this, then wait for "go" or edits:

```
PROBLEM   <one sentence>
FOR       <user> — evidence: <why we believe they need it>
SCENARIOS
  1. Given … When … Then <exact result>
  2. …
  3. …
SKIP      <comma-separated list>
```

## Phase 2: Setup (after "go", about 3 min, no questions)

1. Write `.holdout/scenarios.md` with the full scenarios **including exact results**. It is git-ignored. Only QA reads it.
2. Write `SPEC.md`. It holds the problem, the user, and **one goal per scenario without the exact expected values** (for example "shows a refund estimate", not "shows €24.50"), plus the skip list and "Done looks like".
3. Copy the skip list into the `## Won't build` section of `README.md`, with one line of why per item.
4. Reshape `app/data/seed.json` into fixed, realistic seed data for this problem: a Dublin shop, prices in €, no randomness. Make sure the data contains the cases the scenarios need.
5. Create one GitHub issue per scenario:
   `gh issue create --title "Scenario N: <goal>" --label enhancement --body "<goal + Done looks like. Exact acceptance checks are held out.>"`
   Note the issue numbers.
6. Commit `spec: <problem in 6 words>` and push.

## Phase 3: Build (about 60 min, one slice per scenario)

For each scenario, in order:

1. Build the **thinnest vertical slice** that delivers the goal in `SPEC.md`: UI, logic and data together.
2. Whenever something is ambiguous, **decide it, don't ask.** Append a line to `RULINGS.md`:
   `Ruling: <what> — <why> — <cost if wrong>`
3. Verify with the `verification-before-completion` skill. At minimum, `npm run build` must exit 0, and a quick check of the slice in the browser or with curl must work.
4. Commit `slice N: <goal> (Closes #<issue>)`, then push.
5. **Time box:** if a slice passes 25 min, cut its scope, log a ruling, and move on.

Never read `.holdout/` while building. Never hardcode values to fake a result.

## Phase 4: Design (about 10 min)

Apply the `frontend-design` skill to the whole app, with real content from the seed data. Change styling and layout only, not behaviour. Then verify the build and commit `design: <direction in 4 words>`.

## Phase 5: QA (about 10 min)

1. Spawn the **qa** agent with only these pointers: `.holdout/scenarios.md`, `app/`, and the instruction "write one Playwright test per scenario in app/e2e/ and run them".
2. If any scenario fails, fix the **general behaviour** (never hardcode the expected value), then re-run QA. Do **at most 2 fix rounds**.
3. Commit `qa: scenario tests` (the e2e tests are safe to commit now that the build is done).

## ◆ Meeting 2: the summary

Present exactly this, then stop:

```
Scenario 1  ✅/❌  <one line>   app/test-results/…png
Scenario 2  …
Scenario 3  …
Rulings     <count> (RULINGS.md) — the 2 that matter most: …
Next        fix <x> / cut <y> / freeze → $demo
```

## When to stop and ask (only these)

- An action that's destructive or can't be undone.
- A secret or credential is needed.
- The plan is so broken that every path forward is a guess.
- The 2-hour mark is near with a scenario still failing. Ask whether to cut it or freeze.

Everything else is a ruling. Between the meetings, send the status header but don't ask questions; keep going.
