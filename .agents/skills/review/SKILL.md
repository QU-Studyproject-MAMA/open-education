---
name: review
description: Review one pull request in fresh context on two separate axes, ticket and spec against code and tests, and the standards, and report only verified findings in a short report. In role author (self-review, workflow step 10) the report is one comment on the pull request that every run updates, and a clean run sets the selbstreview status and marks the pull request ready; in role reviewer (step 11) it only reports to the human reviewer. Use when implement finishes a task, when asked to review PR #n or a branch, or to re-run after fixes.
---

# Review

The procedure for steps 10 and 11 of `guidelines/workflow.md`. Your instructions are English; the
report is German.

## Ground rules

- **Fresh context.** Review only in a session or sub-agent that did not write the change. If you
  wrote it, do not review: start the reviewing contexts as described under *Two axes*.
- **Rules from `main`.** Read guidelines, lenses and `toolchain.md` from the target branch, not
  from the pull request: `git fetch origin && git show origin/main:<path>`. A change does not set
  the rules it is judged by. A rule file that `main` does not have yet is introduced by this
  change: judge it by the rules `main` has, and name the new rule files in the report.
- **Two axes, never mixed.** Each axis runs in its own fresh context: the calling session starts
  one sub-agent per axis, or, where sub-agents cannot be started, the author starts one session
  per axis. Only their results are merged.
- **Verified findings only.** Before you report a finding, verify it: the file and line, what is
  wrong, the concrete input or sequence that triggers it, and the rule or requirement it breaks.
  What you cannot verify goes under *Vermutungen*. Matters of taste are not reported.
- **Closed stays closed.** A finding listed in the pull request as `Dismissed:` is not raised
  again, unless the code it refers to changed.
- **Written for people.** The report says only what someone has to fix or decide. What holds is
  not listed.
- **Read only.** Reviewing changes no code, no issue and no pull request. Only the steps under
  *Role author* write to GitHub.

## Input

- `gh pr view <n> --json number,title,body,headRefOid,baseRefName,files,comments,reviews`
- `gh pr diff <n>`
- The task from `Closes #…` and its increment, with all comments
  (`gh issue view … --json title,body,comments`).
- The spec chapters, contract and designs the change touches.
- The author's report on this pull request: their comment with a heading
  `## Selbstreview <commit>` (if there are several, the newest). In role author, if there is
  one, review only the commits after the commit it names, and check whether its findings were
  fixed or dismissed. In role reviewer, review the whole pull request.

## Axis 1: ticket and spec against code and tests

Work through a consistency table, one row per part of the change: each acceptance criterion,
each new or changed requirement, each decision in the ticket.

| Teil | Ticket | Kommentare | Spec | Vertrag | Entwurf | Code | Tests | Urteil |
|---|---|---|---|---|---|---|---|---|

The table is your working tool, not part of the report: a row that does not hold becomes a
finding. Return the findings, and count what you checked (acceptance criteria, requirements,
decisions).

Check:

- Every acceptance criterion has code, a test or a reason why none, and evidence in *Nachweis*.
- Every new or changed requirement is cited by a test, and the test proves the wording. Read the
  test; a citation is only a claim.
- Nothing in the code goes beyond ticket and spec. Nothing listed under *Nicht enthalten* was
  built.
- Every decision in the ticket and its comments is honoured.
- The change stays within its task's area: no spec, code or tests of another area. Shared
  files the task's decisions call for (`toolchain.md`, ADR, glossary) are allowed.
- Every test with a renewed citation was re-read (listed in the pull request).
- An existing test changed only where its requirement changed in this task.

## Axis 2: standards

Read `lenses.md` from `main` and apply every lens whose trigger matches the diff. Always check:

- **Dependencies:** each new one is listed in `toolchain.md` on `main`, or this pull request adds
  its row for a decision recorded in the task.
- **Public repository:** no personal data, study data or credentials in the diff, test data,
  pull request text or commit messages. Agent texts start with the label line.

Return the findings only. Lenses and checks without a finding are not mentioned.

## Report

The calling session merges both axes into one report:

```
Automatisch erstellt von <Modell> mit <Werkzeug>, im Auftrag von @<name>.

## Selbstreview <kurzer SHA>

<Autor | Reviewer>. Geprüft: <n> Akzeptanzkriterien, <n> Anforderungen, <n> Entscheidungen. <Kein Befund. | <n> Befunde:>

1. `<Datei:Zeile>`: <was falsch ist und wodurch es eintritt>. Regel: <Anforderung, Guideline oder Linse>.

Vermutungen:
- `<Datei:Zeile>`: <was sich nicht belegen ließ>.

Frühere Läufe: <SHA> <n> Befunde (<n> behoben, <n> Dismissed) · <SHA> …
```

- One finding, one item of one to three lines. Name the triggering input only where the sentence
  does not already show it.
- Leave out what is empty: no *Vermutungen* without one, no *Frühere Läufe* on the first run,
  zero counts dropped.
- A finding of the last report ends as fixed or with a `Dismissed:` line, also when a decision
  settled it. One that is neither is reported again.
- No table, no list of lenses or checks that passed, no copy of the `Dismissed:` lines: they
  stay in the pull request.
- A new rule file this change introduces gets one sentence.

## Role author (step 10)

The reviewing contexts only return their results. The steps below run in the session that
called `review`, with the author:

1. The author reads the report.
2. Put it on the pull request, also when findings are open: the next run reviews only what
   changed after the commit it names. There is one report comment: your own comment with a
   heading `## Selbstreview <commit>`. Every run replaces its text; nobody else's comment is ever
   changed. The first run posts it and links it in the pull request's *Selbstreview* section.
   If a `gh` call fails, nothing is posted: fix the cause and run this step again.

   ```
   if me=$(gh api user --jq .login) && [ -n "$me" ] &&
      ids=$(ME="$me" gh api --paginate "repos/{owner}/{repo}/issues/<n>/comments?per_page=100" \
        --jq '.[] | select(.user.login == env.ME and (.body | test("(?m)^## Selbstreview [0-9a-f]{7}"))) | .id')
   then
     id=$(printf '%s\n' "$ids" | tail -n 1)
     if [ -n "$id" ]; then
       gh api -X PATCH "repos/{owner}/{repo}/issues/comments/$id" -F body=@<file>
     else
       gh pr comment <n> --body-file <file>
     fi
   else
     echo "gh failed, report not posted" >&2
     false
   fi
   ```

3. With open findings, stop here. The author fixes them, or dismisses them with a
   `Dismissed: <Befund> - <Grund>` line in the pull request, and `review` runs again.
4. With no open finding: check that the pull request's head is still the reviewed commit
   (`gh pr view <n> --json headRefOid`); if not, review the new commits first. Set the status on
   the reviewed commit with the command in `guidelines/ci.md`, then `gh pr ready <n>`.

## Role reviewer (step 11)

Return the report to the human reviewer only. Never post it, never approve, never set a status.
The reviewer decides what they comment.
