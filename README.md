# agentic-hack-kit

A reusable kit for building a demo-able prototype at a hackathon with coding agents (Codex first).
You own the problem, the scenarios, and the verification; the agents do the execution in between.

## The flow

1. **Problem (10 min)** — one sentence: "[Shop] loses [X] because [Y]." No prompting until it exists.
2. **Shape (15 min)** — `$grill` (max 5 questions) → `SPEC.md`: problem sentence, 3 Given/When/Then scenarios, skip list.
3. **Build (90 min)** — main thread, one vertical slice per scenario, each prompt with its own "done when". Commit after each passes.
4. **Freeze & verify (15 min)** — `qa` agent (fresh context, no edits) checks the app against the scenarios.
5. **Demo (10 min)** — `$demo` → DEMO.md + in-app title screen. Hook 20s · live demo 90s · how we built it 20s · next 10s.

## Kit contents (planned)

| Piece | Type | Role |
|---|---|---|
| `$grill` | skill | Interviews you, writes SPEC.md |
| `qa` | `.codex/agents/qa.toml` | Read-only check via Playwright MCP; reports repro / expected / actual / severity |
| `frontend-design` | skill | Picks a deliberate look, bans generic AI defaults |
| `$demo` | skill | DEMO.md + title screen |

Scenarios used as hidden tests are kept in `holdout/` (git-ignored) or off the machine.

## Won't build

- **Slide deck** — demos are 2–3 min; a live product beats slides.
- **PM as a subagent** — subagents return one consolidated answer and can't interview you; grilling runs in the main thread.
- **Builder / UI as subagents** — parallel writes conflict; UI is a skill, not a role.
