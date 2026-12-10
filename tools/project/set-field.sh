#!/bin/sh
# Setzt ein Auswahlfeld eines Issues im GitHub-Projekt "Open Education": Status, Team oder
# Ausführung. Die Skills rufen es an den Stellen auf, die guidelines/tickets.md nennt.
#
#   tools/project/set-field.sh <issue-nr> <Feld> <Wert>
#   tools/project/set-field.sh 42 Status "In Arbeit"
#
# Braucht gh mit dem Scope project (gh auth refresh -s project). Scheitert ein Schritt, endet es
# mit einem Status ungleich 0 und ändert nichts.
set -eu

owner=QU-Studyproject-MAMA
repo=open-education
project_number=1

if [ $# -ne 3 ]; then
  echo "Aufruf: $0 <issue-nr> <Feld> <Wert>" >&2
  exit 2
fi
issue=$1
field_name=$2
value=$3
case $issue in
  '' | *[!0-9]*)
    echo "Keine Issue-Nummer: $issue" >&2
    exit 2
    ;;
esac

project=$(gh project view "$project_number" --owner "$owner" --format json --jq .id)

# Feld-ID und Options-ID in einer Zeile, leer, wenn es Feld oder Wert nicht gibt.
ids=$(FIELD="$field_name" VALUE="$value" gh project field-list "$project_number" \
  --owner "$owner" --format json --jq '.fields[] | select(.name == env.FIELD)
    | .id + " " + ((.options // [])[] | select(.name == env.VALUE) | .id)')
if [ -z "$ids" ]; then
  echo "Das Projekt hat kein Feld \"$field_name\" mit dem Wert \"$value\"." >&2
  exit 2
fi
field=${ids% *}
option=${ids#* }

# Ein neues Issue kommt erst einige Sekunden nach dem Anlegen ins Projekt, und der Workflow
# "Item added to project" setzt dann Backlog. Gewartet wird, bis das geschehen ist, damit er den
# neuen Wert nicht überschreibt: bis zu 15 Abfragen im Abstand von zwei Sekunden.
tries=0
while :; do
  found=$(PROJECT="$project" gh api graphql -F issue="$issue" -f owner="$owner" -f repo="$repo" \
    -f query='query($owner: String!, $repo: String!, $issue: Int!) {
      repository(owner: $owner, name: $repo) { issue(number: $issue) {
        projectItems(first: 20) { nodes { id project { id }
          fieldValueByName(name: "Status") { ... on ProjectV2ItemFieldSingleSelectValue { name } }
        } } } } }' \
    --jq '.data.repository.issue.projectItems.nodes[] | select(.project.id == env.PROJECT)
      | .id + " " + (.fieldValueByName.name // "")')
  item=${found%% *}
  current=${found#* }
  if [ -n "$item" ] && [ -n "$current" ]; then
    break
  fi
  tries=$((tries + 1))
  if [ "$tries" -ge 15 ]; then
    break
  fi
  sleep 2
done
if [ -z "$item" ]; then
  echo "Issue #$issue steht nicht im Projekt." >&2
  exit 1
fi

gh project item-edit --id "$item" --project-id "$project" --field-id "$field" \
  --single-select-option-id "$option" >/dev/null
echo "#$issue: $field_name = $value"
