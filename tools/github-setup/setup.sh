#!/usr/bin/env bash
# Sets the merge options of the repository and its ruleset for main: merge only by pull request
# with squash, one code-owner approval, required checks "verify" and "selbstreview".
# Run it once the repository exists and main has its first commit. Running it again updates both.
set -euo pipefail

REPO=QU-Studyproject-MAMA/open-education
here=$(cd "$(dirname "$0")" && pwd)

gh api -X PATCH "repos/$REPO" \
  -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true -F allow_auto_merge=false \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY >/dev/null

id=$(gh api "repos/$REPO/rulesets" --jq '.[] | select(.name == "main") | .id')
if [ -n "$id" ]; then
  gh api -X PUT "repos/$REPO/rulesets/$id" --input "$here/ruleset.json" >/dev/null
else
  gh api -X POST "repos/$REPO/rulesets" --input "$here/ruleset.json" >/dev/null
fi

echo "$REPO: squash only, ruleset main with one code-owner approval, verify and selbstreview required"
