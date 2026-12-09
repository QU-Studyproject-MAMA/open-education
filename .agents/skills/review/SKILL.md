---
name: review
description: Review one pull request in fresh context on two separate axes, ticket and spec against code and tests, and the standards, and report only verified findings. In role author (self-review, workflow step 10) a clean run posts the report, sets the selbstreview status and marks the pull request ready; in role reviewer (step 11) it only reports to the human reviewer. Use when implement finishes a task, when asked to review PR #n or a branch, or to re-run after fixes.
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
- **Verified findings only.** A finding names the file and line, what is wrong, the concrete
  input or sequence that triggers it, and the rule or requirement it breaks. What you cannot
  verify goes under *Vermutungen*. Matters of taste are not reported.
- **Closed stays closed.** A finding listed in the pull request as `Dismissed:` is not raised
  again, unless the code it refers to changed.
- **Read only.** Reviewing changes no code, no issue and no pull request. Only the steps under
  *Role author* write to GitHub.

## Input

- `gh pr view <n> --json number,title,body,headRefOid,baseRefName,files,comments,reviews`
- `gh pr diff <n>`
- The task from `Closes #…` and its increment, with all comments
  (`gh issue view … --json title,body,comments`).
- The spec chapters, contract and designs the change touches.
- The last report on this pull request: the newest comment that contains a line starting with
  `## Selbstreview`. If there
  is one, review only the commits after the commit it names, and check whether its findings were
  fixed.

## Axis 1: ticket and spec against code and tests

Build a consistency table, one row per part of the change: each acceptance criterion, each new
or changed requirement, each decision in the ticket.

| Teil | Ticket | Kommentare | Spec | Vertrag | Entwurf | Code | Tests | Urteil |
|---|---|---|---|---|---|---|---|---|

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

## Report

```
Automatisch erstellt von <Modell> mit <Werkzeug>, im Auftrag von @<name>.

## Selbstreview <kurzer SHA>

Rolle: Autor | Reviewer. Geprüft: <SHA-Bereich>.

### Konsistenz
<Tabelle>

### Befunde
1. <Datei:Zeile> – <was falsch ist>. Auslöser: <Eingabe>. Regel: <Anforderung oder Guideline>.

### Vermutungen

### Geschlossen
<Dismissed-Zeilen aus dem PR, unverändert>
```

## Role author (step 10)

The reviewing contexts only return their report. The steps below run in the session that called
`review`, with the author:

1. The author reads the report. Post it with `gh pr comment <n> --body-file …`, also when
   findings are open: the next run reviews only what changed after the commit it names.
2. With open findings, stop here. The author fixes or dismisses them, and `review` runs again.
3. With no open finding: check that the pull request's head is still the reviewed commit
   (`gh pr view <n> --json headRefOid`); if not, review the new commits first. Link the report
   in the pull request's *Selbstreview* section, set the status on the reviewed commit with the
   command in `guidelines/ci.md`, then `gh pr ready <n>`.

## Role reviewer (step 11)

Return the report to the human reviewer only. Never post it, never approve, never set a status.
The reviewer decides what they comment.
