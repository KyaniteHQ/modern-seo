#!/usr/bin/env bash
# Turns the refreshed docs in this checkout of BASE into one pull request on BRANCH.
# Needs: BASE, BRANCH, SUMMARY (file from refresh.py, absent when nothing changed), GH_TOKEN.
set -euo pipefail

BOT='41898282+github-actions[bot]@users.noreply.github.com'
TITLE="docs: update the copy of Google's Search documentation"
COPY=(skills/modern-seo/google-docs .claude-plugin/plugin.json)

old=$(git ls-remote origin "refs/heads/$BRANCH" | cut -f1)
if [ -n "$old" ]; then
  git fetch --quiet origin "$old"
  # The committer too, because an amended commit keeps its author.
  people=$(git log --format='%ae%n%ce' "HEAD..$old" | grep -cvxF "$BOT" || true)
  if [ "$people" != 0 ]; then
    echo "::error::A person added commits to $BRANCH, so it was left alone. Merge it or delete it."
    exit 1
  fi
fi
open=$(gh pr list --head "$BRANCH" --base "$BASE" --state open --json number,isCrossRepository \
  --jq 'map(select(.isCrossRepository | not))[0].number // empty')

git add --all -- "${COPY[@]}"
if git diff --cached --quiet; then
  if [ -n "$open" ]; then
    gh pr close "$open" --comment "Google took these changes back. The copy on $BASE is up to date."
  fi
  if [ -n "$old" ]; then
    git push --quiet --force-with-lease="refs/heads/$BRANCH:$old" origin ":refs/heads/$BRANCH"
  fi
  echo "Nothing to propose."
  exit 0
fi

if [ -n "$open" ] && [ -n "$old" ] &&
  [ -z "$(git diff --cached -I '^[0-9]* pages\. Last change: ' "$old" -- "${COPY[@]}")" ]; then
  echo "Pull request $open already proposes this."
  exit 0
fi

git -c user.name='github-actions[bot]' -c user.email="$BOT" commit --quiet -m "$TITLE"
git push --quiet --force-with-lease="refs/heads/$BRANCH:$old" origin "HEAD:refs/heads/$BRANCH"
if [ -n "$open" ]; then
  gh pr edit "$open" --body-file "$SUMMARY"
else
  gh pr create --head "$BRANCH" --base "$BASE" --title "$TITLE" --body-file "$SUMMARY"
fi
