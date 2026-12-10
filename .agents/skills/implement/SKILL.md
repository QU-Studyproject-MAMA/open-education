---
name: implement
description: Carry one task (Aufgabe) or bug (Fehler) from reading the issue to a draft pull request that passed self-review, following workflow steps 4 to 10. Use when someone wants to work on, implement or fix issue #n, or to continue a task from a handover note.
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
- If the issue has a handover note from an earlier session, read it first and continue from
  there.

## 4. Read

1. `gh issue view <n> --json title,body,comments,parent,blockedBy`. The latest comment wins
   over older ones and over the body.
2. The increment with its decisions and linked issues.
3. The spec chapters the task touches, the glossary, `guidelines/`.
4. The contract where the task touches it, and the linked designs.

Then check:

- **Blocked?** If a blocking issue is still open, stop and tell the author.
- **Area:** the Bereich of the task or bug. You change only that area's spec, code and tests,
  plus the shared files its decisions call for (`toolchain.md`, ADR, glossary).
- **Open questions?** If anything is open, remind the author to set the task to *Klären*, run
  `clarify`, and continue once it is decided.
- **Bug:** find the requirement it breaks, from its *Erwartet* field or in the area's spec. If no
  requirement covers the expected behaviour, it is a gap in the spec, not a bug
  (`guidelines/tickets.md`): stop and tell the author. Never specify missing behaviour inside a
  bug.

Assign the author (`gh issue edit <n> --add-assignee @me` from their account) and branch from
current `main`: `git fetch origin && git switch --no-track -c <n>-kurzname origin/main`.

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

After approval, commit the spec change, push the branch (`git push -u origin HEAD`) and open
the draft pull request:

- Title `#<n>: <Thema der Aufgabe>`, body from `.github/pull_request_template.md`, starting with
  the label line from `AGENTS.md`, with `Closes #<n>`.
- Write the body for people, without an account of how you worked: one to three lines per
  section. Lists have one line per entry: per acceptance criterion, re-read test, remaining
  warning and dismissed finding. What the self-review found stays in its report.
- `gh pr create --draft --title … --body-file …`
- The project sets the task to *In Arbeit* once the pull request links it
  (`guidelines/tickets.md`).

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
- Fill *Spec*, *Nachweis* and *Merge-Risiko* in the pull request. *Nachweis* has one line per
  acceptance criterion: the command and its result, or a screenshot.

## 10. Self-review

Push, then run `review` in role author, in fresh context: sub-agents or new sessions that have
not seen this implementation. Never review in this context. It returns a report; then follow
its section *Role author*, which runs here, with the author:

- The author reads the report, and you put it on the pull request, also with open findings. The
  pull request has one report comment: the first run posts it, every later run updates it.
- Each finding is fixed, or the author dismisses it with a reason. Only the author dismisses;
  write `Dismissed: <Befund> - <Grund>` into the pull request's *Selbstreview* section.
- After fixes, push and run `review` again. It checks what changed since the commit its report
  names.
- After a run without open findings, the *Role author* steps set the `selbstreview` status and
  mark the pull request ready. Remind the author to set the task to *Review*.

Set the status and mark the pull request ready only through those steps, never otherwise.

## Afterwards

Peer review and merge are the author's steps 11 and 12. Answer review comments with a fix or a
reason, and run `review` again after every fix. Merge only when the author asks. If the author
decides to merge without approval (`guidelines/ci.md`), first add the line
`Ohne Freigabe: <Grund>` with their reason to the pull request.

## When the session gets long

Before the context runs out, write a handover note as a comment on the task: the branch and pull
request, what is done, what is next, open questions. Show it to the author, post it, and continue
in a new session with this skill.
