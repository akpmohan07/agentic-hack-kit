#!/usr/bin/env bash
# Create a new hackathon project from this template.
#   scripts/new-project.sh <name> [--local]
# --local skips creating the public GitHub repo.
set -euo pipefail

NAME="${1:?usage: new-project.sh <name> [--local]}"
LOCAL="${2:-}"
KIT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$HOME/Workspace/Projects/$NAME"

[[ -e "$DEST" ]] && { echo "✗ $DEST already exists"; exit 1; }

echo "→ Copying kit to $DEST"
mkdir -p "$DEST"
# APFS clone copy (-c) makes node_modules near-instant; falls back to a normal copy.
for item in AGENTS.md CLAUDE.md .agents .claude .codex .gitignore app qa; do
  cp -Rc "$KIT/$item" "$DEST/" 2>/dev/null || cp -R "$KIT/$item" "$DEST/"
done
rm -rf "$DEST/app/.next" "$DEST/qa/test-results" "$DEST/app/fixtures/ai/"*.json

mkdir -p "$DEST/.holdout"
cat > "$DEST/.holdout/scenarios.md" <<'EOF'
# Hidden scenarios (git-ignored; only the qa agent reads this)
<!-- $hack fills this in after Meeting 1 -->
EOF

cat > "$DEST/README.md" <<EOF
# $NAME

_Built at a hackathon with coding agents. \$hack fills in what this is._

## Live
<!-- \$hack adds the live URL after the first deploy -->

## Run locally
<!-- \$hack fills this in once the stack is chosen -->

## Test
\`\`\`bash
cd qa && BASE_URL=http://localhost:<port> npx playwright test
\`\`\`

## Won't build
<!-- \$hack copies the skip list here, one line of why each -->
EOF

touch "$DEST/RULINGS.md"

cd "$DEST"
git init -q -b main
git add -A
git commit -q -m "Start $NAME from agentic-hack-kit"
echo "✓ Local repo ready"

if [[ "$LOCAL" != "--local" ]]; then
  gh repo create "$NAME" --public --source . --push >/dev/null
  echo "✓ Public GitHub repo: $(gh repo view --json url -q .url)"
fi

cat <<EOF

Next:
  1. Open $DEST in Codex
  2. Type:  \$hack <track + problem in one or two sentences>
EOF
