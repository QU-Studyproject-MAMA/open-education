---
name: implement
description: Carry one task (Aufgabe) or bug (Fehler) from reading the issue to a pull request that passed self-review, following workflow steps 4 to 10. Use when someone wants to work on, implement or fix issue #n, or to continue a task from a handover note.
---

# Implement

The entry point for every task and bug. It follows steps 4 to 10 of `guidelines/workflow.md`
and calls the other skills. Read `guidelines/` before you start; where this skill and a
guideline disagree, the guideline wins.

One task, one session, one pull request. Your instructions are English; spec, PR texts and
comments are German.

You act for the author. Show them every commit message, PR text and comment before it goes out.
Stop and ask whenever a decision is missing; never take one yourself.

## Before you start

- The author names the issue. Check that `git config user.name` and `user.email` are their GitHub
  name and GitHub `noreply` address. If not, stop and ask them to set them for this repository.
- Check that `gh auth status` lists the scope `project`: you set the task's status in the
  project with `tools/project/set-field.sh`. If it is missing, ask the author to run
  `gh auth refresh -s project`.
- If the issue has a handover note from an earlier session, read it first and continue from
  there.

## 4. Read

1. `gh issue view <n> --json title,body,comments,parent,blockedBy`. The latest comment wins
   over older ones and over the body.
2. The increment with its decisions, labels and linked issues
   (`gh issue view <increment> --json title,body,comments,labels`).
3. The spec chapters the task touches, the glossary, `guidelines/`.
4. The contract where the task touches it, and the linked designs.

Then check:

- **Blocked?** If a blocking issue is still open, find its open pull request, whose branch
  starts with `<blocker>-` (`gh pr list --json number,headRefName`). With one, this task is
  stacked on that branch (`guidelines/workflow.md`, *Branches, Commits und PRs*). Without one, or
  if more than one blocker is still open, stop and tell the author: a task stacks on one branch
  only.
- **Area:** the Bereich of the task or bug. You change only that area's spec, code and tests,
  plus the shared files its decisions call for (`toolchain.md`, ADR, glossary).
- **Open questions?** If anything is open, set the task to *Klären*
  (`tools/project/set-field.sh <n> Status Klären`), run `clarify`, and continue once it is
  decided.
- **Bug:** find the requirement it breaks, from its *Erwartet* field or in the area's spec. If no
  requirement covers the expected behaviour, it is a gap in the spec, not a bug
  (`guidelines/tickets.md`): stop and tell the author. Never specify missing behaviour inside a
  bug.

Assign the author (`gh issue edit <n> --add-assignee @me` from their account), set the task to
*In Arbeit*, and its increment too if it is still *Bereit*. Branch from current `main`:
`git fetch origin && git switch --no-track -c <n>-kurzname origin/main`. A stacked task branches
from its blocker's branch instead and records it as its base, which `gh pr create` and `review`
read: `git switch --no-track -c <n>-kurzname origin/<base>`, then
`git config branch.<n>-kurzname.gh-merge-base <base>`.

**Konzept task:** if the task's increment carries the label `konzept`, skip steps 5 to 8
(`guidelines/workflow.md#konzept`). Write the concept with the author in the area's `konzept/`
folder, in the format the guideline names; the author confirms its content before you commit.
Start the pull request text as step 7 describes, with *Keine Spec-Änderung* under *Spec* and,
per acceptance criterion, where the concept shows it under *Nachweis*. In step 9, run what
`verify` runs and, instead of playing the acceptance criteria through, check that the concept
shows each of them. Then step 10.

## 5. Change the spec

Use `spec-writing`. For the contract use `contract`. Propose each requirement; the author
confirms the wording. New requirements carry `planned` until their test exists.

## 6. Plan

Write the plan as `guidelines/workflow.md` step 6 lists it: requirements with IDs, modules, test
entry points, dependencies, what does not change. For each item under *Zu entscheiden*, and each
dependency missing from `toolchain.md` that the task names, prepare the decision with `decide`.
A dependency the task does not name sends you back to step 2.

## 7. Approval

Show the spec diff and the plan, and wait for an explicit approval. No code before it. If the
plan contains a technical decision, the team decides it first and you record it in the task.

After approval, commit the spec change. Nothing is pushed before the self-review in step 10.

Start the pull request text now and keep it in the git directory, never committed, until step 10
opens the pull request: `$(git rev-parse --git-dir)/pr-body.md`.

- Title: the issue's title word for word without its type and without an issue number, e.g.
  `Kurs anlegen (Backend)` for `Aufgabe: Kurs anlegen (Backend)`. Body from
  `.github/pull_request_template.md`, starting with the label line from `AGENTS.md`, with
  `Closes #<n>`.
- Write the body for people, without an account of how you worked: one to three lines per
  section. Lists have one line per entry: per acceptance criterion, re-read test and remaining
  warning. Nothing from the self-review goes into it.

## 8. Implement

Use `tdd`. Cite requirements with `spec-writing`. Use only dependencies from `toolchain.md`. A
technical decision from step 7 goes into this pull request: its `toolchain.md` row and, where
needed, its ADR. Commit in small steps; every commit you make carries
`Co-Authored-By: <model> <noreply address of its vendor>`.

## 9. Verify

- Run `node tools/spec-check/src/cli.ts check --dir <area>` and the area's tests. Everything that
  `verify` runs must pass locally.
- Fix every `spec-check` warning or explain it in the pull request.
- Read every test you changed: does it prove what its requirement says?
- Play through every acceptance criterion once. For the user interface, take a screenshot for the
  *Nachweis* section.
- Fill *Spec*, *Nachweis* and *Merge-Risiko* in the pull request text. *Nachweis* has one line
  per acceptance criterion: the command and its result, or a screenshot.

## 10. Self-review

Commit everything. Before each `review` run, a stacked task whose base has merged meanwhile
leaves its stack (*Afterwards*, *Stacked task*). Then run `review` in role author, in fresh
context: sub-agents or new sessions that have not seen this implementation. Never review in this
context. It reviews the local branch and returns a report for the author; then follow its section
*Role author*, which runs here, with the author:

- Each finding is fixed in a new commit, or the author dismisses it. Only the author dismisses;
  the decision goes into a commit message as `Dismissed: <Befund> - <Grund>`. Then `review` runs
  again on what changed.
- A run without open findings pushes the branch, sets the `selbstreview` status, opens the pull
  request ready and sets the task to *Review*.

Push, set the status and open the pull request only through those steps, never otherwise.

## Afterwards

Peer review and merge are the author's steps 11 and 12. Answer review comments with a fix or a
reason. Commit each fix and run `review` again before you push: its *Role author* steps push, set
the status and request the review again. Merging `main` into the branch is a commit like a fix and
needs its own `review` run. Merge only when the author asks, with
`gh pr merge <n> --squash --delete-branch`. If the author decides to merge without approval
(`guidelines/ci.md`), first add the line `Ohne Freigabe: <Grund>` with their reason to the pull
request, then merge with `gh pr merge <n> --squash --admin --delete-branch`: `--admin` passes
`main-freigabe`, and is used only in this case. When only merges of `main` came after the last
approval (`review`, *Role author*, step 3), the reason is
`Ohne Freigabe: main eingearbeitet nach Freigabe an <short SHA>`. `--admin` also passes the
`selbstreview` check, open change requests and the resolved threads, so first check all three:
`selbstreview` in `gh pr view <n> --json statusCheckRollup,reviewDecision`, `reviewDecision` not
CHANGES_REQUESTED, and no `isResolved: false` in
`gh api graphql -f query='{repository(owner:"QU-Studyproject-MAMA",name:"open-education"){pullRequest(number:<n>){reviewThreads(first:100){nodes{isResolved}}}}}'`.

**Stacked task:** its pull request is merged only after its base. Merge changes to the base into
the branch, never rebase. Once the base has merged (`gh pr view <base> --json state`), leave the
stack: `git config --unset branch.<n>-kurzname.gh-merge-base`, merge `origin/main` into the
branch, and run `review` as for any merge of `main`. GitHub has then retargeted an open pull
request to `main`; one not yet opened, `review` opens against `main`. GitHub reads `Closes #<n>`
only in pull requests that target `main`: if the task is still open after the merge, close it
with `gh issue close <n>`.

After the merge the project sets the task to *Fertig*. Then, with `tools/project/set-field.sh`,
also when the author merged on GitHub and asks you afterwards:

- If it was the last open task of its increment, set the increment to *Review*.
- Set each issue this task blocked to *Bereit* once it can start (`guidelines/tickets.md`): none
  of its blockers is open, or only one, whose pull request is open. Not if it has already started.

## When the session gets long

Before the context runs out, write a handover note as a comment on the task: the branch and pull
request, what is done, what is next, open questions. A branch is local until its self-review is
clean, so the next session continues on the same machine. Show it to the author, post it, and continue
in a new session with this skill.
