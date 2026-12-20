#!/usr/bin/env bash
# Sets the merge options of the repository and its two rulesets for main:
#   main           merge only by pull request with squash, "verify" required, no force push, no
#                  deletion. Nobody can bypass it.
#   main-freigabe  one code-owner approval, dismissed by a new commit, all review threads
#                  resolved, "selbstreview" required.
#                  Members of both teams may bypass it when merging a pull request, for the
#                  exceptions in guidelines/ci.md.
# Run it once the repository exists, main has its first commit and both teams exist.
# Running it again updates both rulesets.
set -euo pipefail

REPO=QU-Studyproject-MAMA/open-education
ORG=${REPO%%/*}
here=$(cd "$(dirname "$0")" && pwd)

gh api -X PATCH "repos/$REPO" \
  -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
  -F delete_branch_on_merge=true -F allow_auto_merge=false \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY >/dev/null

frontend=$(gh api "orgs/$ORG/teams/frontend" --jq .id)
backend=$(gh api "orgs/$ORG/teams/backend" --jq .id)

apply() { # name, file
  local id
  id=$(gh api "repos/$REPO/rulesets" --jq ".[] | select(.name == \"$1\") | .id")
  sed -e "s/\"TEAM_FRONTEND_ID\"/$frontend/" -e "s/\"TEAM_BACKEND_ID\"/$backend/" "$here/$2" |
    if [ -n "$id" ]; then
      gh api -X PUT "repos/$REPO/rulesets/$id" --input - >/dev/null
    else
      gh api -X POST "repos/$REPO/rulesets" --input - >/dev/null
    fi
}

apply main ruleset.json
apply main-freigabe ruleset-freigabe.json

echo "$REPO: squash only; ruleset main (PR, verify) and main-freigabe (code-owner approval, threads, selbstreview; teams may bypass)"
