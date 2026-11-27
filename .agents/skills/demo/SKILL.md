---
name: demo
description: Prepare the 2-minute live demo after the build is frozen. Runs a security check, makes sure the live URL works, writes DEMO.md, adds an in-app title screen, and finalises the README. Use when the user types $demo or says the build is frozen.
---

# $demo: from frozen build to a 2-minute pitch

No slides. The live product is the presentation. Start every message with the `$hack`-style status header, using the phase name `Demo`.

## 1. Security check (do this first, because the repo is public)

- `git ls-files | grep -Ei '\.env|holdout|secret|key'` must return nothing except `.env.example`.
- `git log -p | grep -Ei 'sk-[a-z0-9]|api[_-]?key\s*=\s*\S{12,}'` must return nothing.
- Run the stack's dependency audit (`npm audit --omit=dev`, or `pip-audit` / `uv pip audit` for Python). Report high or critical findings and don't fix them now unless one is trivial.
- Report what you found in one block. If a secret was ever committed, tell the user to rotate it.

## 2. Live URL

- Make sure the latest commit is deployed, and open the live URL to check it loads.
- Check that the live app uses saved AI responses if the hosting service lacks the API key, or set `AI_MODE=fixtures` (or the stack's equivalent) there, so the demo is repeatable.
- If deployment is broken, say so plainly. The demo then runs locally, and the live URL becomes a "Next" item.

## 3. DEMO.md

```
# <App name>: <one-line promise>
Live: <url>   ·   Backup: local (`<run command>`)

## Hook (20s)
"Meet <user>. Every week they lose <X> because <Y>."

## Live demo (90s): click path
1. <Scenario 1 as clicks> → point at <exact result>
2. …
3. …

## How we built it (20s)
"Agents with hidden tests: a PM grilled the spec and picked the stack from evidence, a builder shipped
one slice per scenario and deployed after the first, and a fresh QA agent checked the live app against
scenarios the builder never saw. 3 issues, 3 closed."

## Next (10s)
<one line>

## Known limitations (honest)
- …
```

Take the click path from the demo flow in `SPEC.md` and the exact results the QA run confirmed. If the app shows any number, add one line on which decision that number helps the user make.

## 4. Title screen

Add an opening screen (route, page or section, whatever fits the stack) that shows the app name, the one-line promise, and a single "Start demo" button leading to the first screen of the demo flow. Use the existing design. Verify, then redeploy.

## 5. README

Make sure `README.md` has:
- What it is, in one paragraph.
- The live URL.
- How to run it locally.
- The `## Won't build` section.

## 6. Commit and push

Commit `demo: pitch script and title screen` and push. Then print DEMO.md in full so the user can rehearse.
