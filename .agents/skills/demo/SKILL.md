---
name: demo
description: Prepare the 2-minute live demo after the build is frozen. Writes DEMO.md, adds an in-app title screen, runs a security check, and finalises the README. Use when the user types $demo or says the build is frozen.
---

# $demo: from frozen build to a 2-minute pitch

No slides. The live product is the presentation.

## 1. Security check (do this first, because the repo is public)

- `git ls-files | grep -Ei '\.env|holdout|secret|key'` must return nothing except `.env.example`.
- `git log -p | grep -Ei 'sk-[a-z0-9]|api[_-]?key\s*=\s*\S{12,}'` must return nothing.
- Run `cd app && npm audit --omit=dev`. Report high or critical findings and don't fix them now unless one is trivial.
- Report what you found in one block. If a secret was ever committed, tell the user to rotate it.

## 2. DEMO.md

```
# <App name>: <one-line promise>

## Hook (20s)
"Meet <shop>. Every week they lose <X> because <Y>."

## Live demo (90s): click path
1. <Scenario 1 as clicks> → point at <exact result>
2. …
3. …

## How we built it (20s)
"Agents with hidden tests: a PM grilled the spec, a builder shipped one slice per scenario,
and a fresh QA agent checked it against scenarios the builder never saw. 3 issues, 3 closed."

## Next (10s)
<one line>

## Known limitations (honest)
- …
```

Take the click paths from `.holdout/scenarios.md` and the exact results the QA run confirmed. If the app shows any number, add one line on which decision that number helps the user make.

## 3. Title screen

Add a route `/pitch` that shows the app name, the one-line promise, and a single "Start demo" button linking to the app's first screen. Style it with the existing design. Verify that the build passes.

## 4. README

Make sure `README.md` has:
- What it is, in one paragraph.
- How to run it (`cd app && npm run dev`).
- The `## Won't build` section.

## 5. Commit and push

Commit `demo: pitch script and title screen` and push. Then print DEMO.md in full so the user can rehearse.
