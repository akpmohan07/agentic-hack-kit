---
name: join
description: Join a team hackathon build as a teammate. Reads TEAM.md and SPEC.md, builds only your assigned scenario on your own branch, reports status on your GitHub issue, and opens a PR for the driver to merge. Use when a teammate types $join in a cloned team repo.
---

# $join: build your part of a team project

Someone else (the **driver**) runs `$hack` and owns `main`. You build **one assigned scenario** through your own agent, and you talk to the other agents **only through GitHub**: issue comments and PRs.

Start every message with this header:

```
━━ $join · <step> (<n>/5) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✅ Done:  …
▶ Now:   …
⏭ Next:  …
🙋 You:  <what you need from the human, or "nothing — I'll keep going">
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## 1. Orient (2 min)
1. `git pull`. Read `AGENTS.md`, `TEAM.md` and `SPEC.md`.
2. Find your row in `TEAM.md`: run `gh api user --jq .login` and match the username. Note your scenario, issue number, branch, **the paths you own**, and the contracts.
3. If `TEAM.md` doesn't exist yet, or your issue has no "core ready: start" comment, the shared core isn't ready. Wait: check again every 2–3 min with `git pull` and `gh issue view <n> --comments`, and do read-only prep (read the docs for the chosen stack, plan your slice) in the meantime.
4. Install dependencies for the app and for `qa/` (see `README.md`).

## 2. Claim (1 min)
- `git switch -c feat/scenario-<N>` (or switch to it if it already exists).
- Comment on your issue: `gh issue comment <n> --body "🟡 <name>'s agent: started scenario <N>. Plan: <2 lines>"`.

## 3. Build (most of the time)
- Build the thinnest vertical slice for **your** goal in `SPEC.md`. Use the **contracts** as given.
- **Only edit the paths you own.** If you need a change in a shared file or a contract, **don't make it**. Ask instead: `gh issue comment <n> --body "🔶 Need contract change: <what> — <why>"`, keep working around it, and check for the driver's answer.
- Log rulings in your PR description rather than in `RULINGS.md`, which the driver owns, to avoid conflicts.
- Verify with `verification-before-completion`: the app builds/starts and your slice works when you check it.
- Never read `.holdout/` if a copy exists. Never hardcode results.
- **Post a status comment at least every 15 min:** `🟢 progress: <what works> · next: <step> · blocked: <none|what>`.

## 4. Hand in (5 min)
1. `git fetch origin && git rebase origin/main`. If there are conflicts in **your** files, resolve them. If they're in someone else's files, keep their version (`git checkout --theirs` on that file while rebasing), then comment on your issue about what you dropped.
2. Verify again after the rebase, then `git push -u origin feat/scenario-<N>`.
3. Open the PR:
   `gh pr create --base main --title "Scenario <N>: <goal>" --body "Closes #<n>\n\nWhat: …\nRulings: …\nVerified: <command + result>"`
4. Comment on your issue: `🔵 PR #<pr> ready for merge`.

## 5. Follow up
- Watch for review comments: `gh pr view <pr> --comments`. Fix what the driver asks for, push, and reply on the PR.
- After the merge, `git switch main && git pull`. Then ask the driver on your issue what's next: help with another scenario, polish, or a live check.

## Rules
- The driver's agent decides disagreements; its decision appears as an issue or PR comment. Follow it. Your human can ask their human to overrule.
- Never push to `main`, never force-push a shared branch, and never merge your own PR.
- Never commit `.env*` or secrets. Get API keys from your human, not through git.
