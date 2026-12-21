---
name: review
description: Review one change in fresh context on two separate axes, ticket and spec against code and tests, and the standards, and return only verified findings in a short report. In role author (self-review, workflow step 10) it reviews the local branch before anything is pushed, and a clean run pushes, sets the selbstreview status and opens the pull request; in role reviewer (step 11) it reviews a pull request for the human reviewer. It never posts its report. Use when implement finishes a task, when asked to review a branch or PR #n, or to re-run after fixes.
---

# Review

The procedure for steps 10 and 11 of `guidelines/workflow.md`. Your instructions are English; the
report is German.

The self-review catches problems before anyone else sees the change. Its report goes to the
author in the session and nowhere else: not to the pull request, not to the issue.

## Ground rules

- **Fresh context.** Review only in a session or sub-agent that did not write the change. If you
  wrote it, do not review: start the reviewing contexts as described under *Two axes*.
- **Rules from `main`.** Read guidelines, lenses and `toolchain.md` from `main`, not from the
  change or the branch it is stacked on: `git fetch origin && git show origin/main:<path>`. A
  change does not set the rules it is judged by. A rule file that `main` does not have yet is
  judged by the rules `main` has.
- **Two axes, never mixed.** Each axis runs in its own fresh context: the calling session starts
  one sub-agent per axis, or, where sub-agents cannot be started, the author starts one session
  per axis. Only their results are merged.
- **Verified findings only.** A finding names the file and line, what is wrong, the concrete
  input or sequence that triggers it, and the rule or requirement it breaks. What you cannot
  verify goes under *Vermutungen*. Matters of taste are not reported.
- **Findings that matter.** Report what breaks a requirement, a decision, the normal flow, security
  or the public-repository rule, or what a reviewer would ask to change. Edge cases that need a
  broken tool, a missing network or hand-crafted input go under *Vermutungen*.
- **Resolve, do not delegate.** Never report "check whether …" when the repository, the issue or
  a command answers it. Look it up, then report the problem or nothing. Prove a suspicion with a
  targeted command or test; do not re-run what `verify` runs anyway.
- **Closed stays closed.** A point already decided is not raised again, unless the code it refers
  to changed: a `Dismissed: <Befund> - <Grund>` line in a commit message of the change, a
  decision in the issue or its comments, or a resolved review thread. Commit messages: in role
  author `git log origin/<base>..HEAD`, in role reviewer the `commits` of the pull request.
- **Re-runs converge.** A re-run checks whether the earlier findings are fixed and reviews only
  what changed since the earlier run. It does not reopen what an earlier run passed.
- **Read only.** The reviewing contexts change nothing. Only the steps under *Role author* write.

## Input

**Role author** (the author's local branch, before it is pushed):

- Everything is committed: `git status --short` is empty. The report names the commit it
  reviewed, and only that commit can get the status.
- The base: `main`, or for a stacked branch (`guidelines/workflow.md`) the branch in
  `git config branch.<branch>.gh-merge-base`.
- The change: `git fetch origin && git diff origin/<base>...HEAD`. On a re-run, the caller names
  the commit of the earlier run; review `git diff <earlier>..HEAD` and the earlier findings. Once
  the pull request is open, the earlier run is the pushed head: `git diff origin/<branch>..HEAD`.
  A commit that only merges `main` or the base is reviewed for its conflict resolutions
  (`git show --remerge-diff <commit>`, git 2.36 or newer) and for whether the change still fits
  what it merged, not for that branch's own changes. If the commits since the earlier run mix
  both, review the others with `git log --no-merges -p <earlier>..HEAD ^origin/<base>`.
- The pull request text, which `implement` keeps in `$(git rev-parse --git-dir)/pr-body.md` until
  the pull request exists, or the open pull request's body.

**Role reviewer** (an open pull request, as a whole):

- `gh pr view <n> --json number,title,body,headRefOid,baseRefName,files,commits,comments,reviews`
- `gh pr diff <n>`

**Both:** the task from `Closes #…` and its increment, with all comments and the
increment's labels (`gh issue view … --json title,body,comments,labels`), and the spec
chapters, contract and designs the change touches.

## Axis 1: ticket and spec against code and tests

Work through a consistency table, one row per part of the change: each acceptance criterion,
each new or changed requirement, each decision in the ticket.

| Teil | Ticket | Kommentare | Spec | Vertrag | Entwurf | Code | Tests | Urteil |
|---|---|---|---|---|---|---|---|---|

The table is your working tool, not part of the report: a row that does not hold becomes a
finding. Fill the Code and Tests cells from reading the code, not from what the pull request text
claims. Return the findings, and count what you checked (acceptance criteria, requirements,
decisions).

**Konzept task** (its increment carries the label `konzept`, `guidelines/workflow.md#konzept`):
the concept takes the place of code and tests. Fill the Code cell from the concept and leave
Tests empty. Check each acceptance criterion against the concept, the folder and format the
guideline names, and that the concept covers the requirements its task and increment name. The
checks below about requirements and tests do not apply.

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
- **The approach.** Name in one sentence how the change solves the task, and the strongest
  alternative: another layer, fixing it at the source, an existing mechanism. If the alternative
  avoids a cost this change accepts, that is a finding with the alternative.

## Axis 2: standards

Read `lenses.md` from `main` and apply every lens whose trigger matches the diff. Always check:

- **Dependencies:** each new one is listed in `toolchain.md` on `main`, or this change adds its
  row for a decision recorded in the task. On a stacked branch, a row its base adds counts too.
- **Public repository:** no personal data, study data or credentials in the diff, test data,
  pull request text or commit messages. Agent texts start with the label line.
- **Comments** the diff adds or touches say why, not what, and are still true.
- **No duplicate:** for each new helper, rule or query, search the repository for one that already
  does it.
- **Tests that prove something:** each added or changed test fails without the change.

A bug in unchanged code is in scope only when it undermines the task or the change makes it more
likely to hit; mark it *bestehend*. Return the findings only. Lenses and checks without a finding
are not mentioned.

## Report

The calling session merges both axes into one report for the author:

```
Selbstreview <kurzer SHA>. Geprüft: <n> Akzeptanzkriterien, <n> Anforderungen, <n> Entscheidungen. <Kein Befund. | <n> Befunde:>

1. `<Datei:Zeile>`: <was falsch ist und wodurch es eintritt>. Regel: <Anforderung, Guideline oder Linse>.

Vermutungen:
- `<Datei:Zeile>`: <was sich nicht belegen ließ>.
```

- One finding, one item of one to three lines. Name the triggering input only where the sentence
  does not already show it.
- Leave out what is empty: no *Vermutungen* without one, zero counts dropped.
- No table, no list of lenses or checks that passed.

## Role author (step 10)

The reviewing contexts only return their results. These steps run in the session that called
`review`, with the author:

1. Show the author the report. It is not posted anywhere.
2. **Open findings:** stop. Each one is fixed in a new commit, or the author decides against it.
   Only the author dismisses. Record the decision where the next review reads it: a line
   `Dismissed: <Befund> - <Grund>` in the message of the next commit, or, if there is none,
   amended into the last one (`git commit --amend`, possible because nothing is pushed). Then run
   `review` again on what changed.
3. **No open finding:** the commit you push must be the reviewed one. Check
   `git diff --quiet <reviewed> HEAD` and an empty `git status --short`; amending a commit message
   keeps it, anything else needs a new run. Then:
   - `git push -u origin HEAD`.
   - Set the status on the pushed commit with the command in `guidelines/ci.md`. Always before the
     pull request is opened or marked ready: without it, the guard puts the pull request back to
     draft.
   - No pull request yet: `gh pr create --title … --body-file "$(git rev-parse --git-dir)/pr-body.md"`,
     ready, not draft. For a stacked branch it targets the base from `gh-merge-base`.
     A draft pull request: `gh pr ready <n>`.
     An open pull request that others have reviewed: request their review again, since an
     approval counts only for the commit it saw (`guidelines/workflow.md`, step 11). Reviewers
     are everyone except the author who left a review or a comment, from
     `gh pr view <n> --json reviews,comments`. Keep only `authorAssociation` MEMBER,
     COLLABORATOR or OWNER, since GitHub cannot request others, then request each one:
     `gh api -X POST repos/QU-Studyproject-MAMA/open-education/pulls/<n>/requested_reviewers -f 'reviewers[]=<login>'`.
     Not when the commits since the last approval only merge `main`: the author approves those
     themselves (`guidelines/ci.md`, exception). The last approval is the newest review with
     state APPROVED, or DISMISSED after GitHub dismissed it on the push, by a member of the team
     that owns the area (`gh api orgs/QU-Studyproject-MAMA/teams/<team>/memberships/<login>`).
     A dismissed change request also shows as DISMISSED, so name the reviewer and commit to the
     author, who confirms it was an approval. `git log --no-merges <its commit.oid>..HEAD
     ^origin/main` is then empty.
   - Set the task to *Review*: `tools/project/set-field.sh <task> Status Review`.
   - If this opened the pull request, set each task this one blocks to *Bereit* when this one is
     its only open blocker (`gh issue view <task> --json blocking`, then `blockedBy` of each):
     it can now start, stacked on this branch (`guidelines/workflow.md`).

## Role reviewer (step 11)

Return the report to the human reviewer only. Never post it, never approve, never set a status.
The reviewer decides what they comment.
