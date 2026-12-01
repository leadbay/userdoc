#!/usr/bin/env bash
# Publish this repository to the "Leadbay Docs" site on Ploy.
#
# The repository on GitHub stays the source: this copies the committed tree into
# the site's Ploy Git repository, syncs it into Ploy, and publishes it.
#
#   scripts/deploy-ploy.sh staging      # preview on Ploy's staging address
#   scripts/deploy-ploy.sh production   # docs.leadbay.app
#
# Needs the Ploy CLI, signed in with `ploy login` or PLOY_API_TOKEN (a Leadbay
# workspace token, as in .github/workflows/deploy.yml).
set -euo pipefail

TARGET="${1:?usage: deploy-ploy.sh staging|production}"
export PLOY_WORKSPACE_ID="${PLOY_WORKSPACE_ID:-6c0efd15-6df0-44fc-b9ca-108cc954d4c2}"
export PLOY_SITE_ID="${PLOY_SITE_ID:-59173b50-391b-4c51-8981-0eff06f4a519}"
export PLOY_NO_UPDATE_CHECK=1
PLOY="${PLOY:-ploy}"

ROOT="$(git rev-parse --show-toplevel)"
SHA="$(git -C "$ROOT" rev-parse --short HEAD)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

"$PLOY" site git clone "$WORK/site" --site "$PLOY_SITE_ID" >/dev/null
# Copy exactly what is committed here, so local build output never ships.
mkdir "$WORK/src"
git -C "$ROOT" archive HEAD | tar -x -C "$WORK/src"
rsync -a --delete --exclude .git "$WORK/src/" "$WORK/site/"

cd "$WORK/site"
# --force: .gitignore lists "Capture d*", yet 53 screenshots with that name are
# committed and must ship. The tree is a git archive, so nothing else is ignored.
git add -A --force
if git diff --cached --quiet; then
  echo "Ploy already has leadbay/userdoc@$SHA"
else
  git -c user.name="leadbay-docs-deploy" -c user.email="docs-deploy@leadbay.ai" \
    commit -q -m "Sync from leadbay/userdoc@$SHA"
  git push -q ployspace HEAD:main
fi
# Ploy answers "Sandbox is starting up" while the site's sandbox wakes; retry.
for attempt in 1 2 3 4 5 6; do
  if "$PLOY" site git sync --site "$PLOY_SITE_ID" >/dev/null; then break; fi
  [ "$attempt" = 6 ] && { echo "ploy site git sync kept failing" >&2; exit 1; }
  sleep 30
done

OUT="$("$PLOY" site publish --site "$PLOY_SITE_ID" --target "$TARGET" --json)"
OP="$(printf '%s' "$OUT" | sed -n 's/.*"operationId":"\([^"]*\)".*/\1/p')"
echo "Publishing leadbay/userdoc@$SHA to $TARGET (operation ${OP:-unknown})"
for _ in $(seq 1 90); do
  sleep 10
  set +e
  STATUS="$("$PLOY" site publish --site "$PLOY_SITE_ID" --target "$TARGET" --status ${OP:+--op "$OP"} --json 2>&1)"
  CODE=$?
  set -e
  if [ "$CODE" = 5 ]; then
    printf '%s\n' "$STATUS" >&2
    echo "Publish failed" >&2
    exit 1
  fi
  case "$STATUS" in
    *'"succeeded"'*) echo "Published to $TARGET"; exit 0 ;;
  esac
done
echo "Publish still running after 15 minutes" >&2
exit 1
