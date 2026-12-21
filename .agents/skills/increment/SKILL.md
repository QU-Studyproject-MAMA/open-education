---
name: increment
description: Draft an increment issue from requirements and source material (workflow step 1), split a clarified increment into one task per area with dependencies (step 3), and record the acceptance (step 13) with its bugs. Use when someone wants to plan, write up, size or split an increment, create its tasks on GitHub, or hold its acceptance.
---

# Increment

The procedure for steps 1, 3 and 13 of `guidelines/workflow.md`. Ticket types, assignees, status
and the `gh` commands are in `guidelines/tickets.md`. Read both before you start. If this skill
and a guideline disagree, the guideline wins.

Your instructions are English; everything you write on GitHub is German, uses glossary terms,
and starts with the label line from `AGENTS.md`. The responsible person reads every issue text
before you create or change it. Draft into a file and pass it with `--body-file`.

Never put study data, quotes, real names or notes about people into an issue. Requirements come
from the team's Miro board, which agents cannot read: cite each by its ID (such as G1.1 or Z1)
with the wording the person gives you, not by the material behind them.

**Konzept increments.** An increment with the label `konzept` designs instead of building
(`guidelines/workflow.md#konzept`). Its acceptance criteria name what the concepts show, not what
runs on the staging server, and its size is a design for about a week, without a contract. The
split proposes one task per concept in the area that owns it, with no contract task. Its
acceptance is a walkthrough with the product owner: skip the staging-server check in step 13, and
turn each requested change into a new task of the increment, created and set as in step 3, or a
point for a later one. Close the increment only when those tasks are closed too.

## Step 1: Draft

1. Ask which increment this is. If it already sits in the backlog, read it with
   `gh issue view <n> --json title,body,comments,parent,labels`, and its theme the same way.
   Ask whether it is a Konzept increment; if so and the label is missing, add it with
   `gh issue edit <n> --add-label konzept`.
2. Read what the person names as sources (requirement IDs, concepts, design links), the spec chapters the
   increment touches, the glossary and `guidelines/toolchain.md`.
3. Fill the fields of `.github/ISSUE_TEMPLATE/inkrement.yml`, one `### Feldname` heading each:
   - **Ziel:** what is possible afterwards, one or two sentences.
   - **Verhalten:** what users do and see. No implementation, no technology.
   - **Akzeptanzkriterien:** a checklist; each item can be demonstrated on the staging server.
   - **Nicht enthalten:** what is close but out of scope.
   - **Quellen:** requirement IDs with their wording, the concepts from Konzept increments it
     builds on, and design links.
   - **Entscheidungen:** empty. Step 2 fills it.
4. Check the size: buildable and demonstrable in about a week, through contract, backend and
   frontend. If it is larger, propose a cut into two increments and ask which one to keep.
5. List the open questions you noticed below the draft, for `clarify`. Do not answer them, and do
   not hide a decision in a wording.
6. After the person confirms: `gh issue edit <n> --body-file …`, or for a new increment
   `gh issue create --type Inkrement --parent <theme> --title "Inkrement: …" --body-file …`,
   with `--label konzept` for a Konzept increment.
   Assign the person (`--add-assignee`) and set the increment to *Klären*:
   `tools/project/set-field.sh <n> Status Klären`.

Continue with `clarify` in the same session.

## Step 3: Split

1. Read the increment again with its comments. Every question must be decided and recorded under
   *Entscheidungen*. If one is open, stop and go back to `clarify`.
2. Propose one task per area the increment touches: Gemeinsam for the contract (and for
   guidelines, glossary, skills, tools), Backend, Frontend. Fill the fields of
   `.github/ISSUE_TEMPLATE/aufgabe.yml`:
   - **Title:** `Aufgabe: <increment name> (<Bereich>)`, in a Konzept increment
     `Aufgabe: <concept>`. If the name exists already (a task split in two, or a task added after
     a concept's acceptance), add what sets it apart inside the parentheses, e.g.
     `Aufgabe: Kurs anlegen (Backend, Import)` or `Aufgabe: Datenmodell (Rollen)`. No other task
     or bug may have the same name, because its pull request takes the name as its title
     (`guidelines/tickets.md`).
   - **Bereich.**
   - **Auftrag:** what holds in this area afterwards. Behaviour, not approach. No file paths.
   - **Akzeptanzkriterien:** testable, as a checklist.
   - **Nicht enthalten.**
   - **Zu entscheiden:** technical questions still open that this task needs. One task may consist
     mainly of a decision together with its first use.
3. Hand over what step 2 decided for repository files: new glossary terms, ADRs, `toolchain.md`
   entries. Put each into the first task that needs it, as part of its Auftrag.
4. Check each task's size: it fits one agent session and its PR can be reviewed in about an hour.
   If not, split it now.
5. Set the dependencies: the contract task blocks the backend and frontend tasks. In a Konzept
   increment, a concept's task blocks the task of each concept that builds on it.
6. Show the whole proposal. After the person confirms, create each task with
   `gh issue create --type Aufgabe --parent <increment> --title "Aufgabe: …" …`, then the
   dependencies with
   `gh issue edit <n> --add-blocked-by <blocking task>`. Leave assignees empty: the author enters
   themself when they start. The proposal names each task's Ausführung (Agent or Mensch); the
   person decides it.
7. Set the fields with `tools/project/set-field.sh` (`guidelines/tickets.md`): each task's Team
   (from its Bereich: Frontend, Backend, or beide for Gemeinsam) and Ausführung, *Bereit* for
   each task that nothing blocks, and *Bereit* for the increment.

## Step 13: Acceptance

1. Check that every task is closed by its merged pull request:
   `gh issue view <increment> --json subIssues`, then each task's linked pull request, and that
   the tasks are on the staging server. If the increment is not on *Review* yet, set it.
2. During the acceptance with the product owner, note what turns up. For each point the person
   decides: a bug of this increment, or part of a later increment.
3. **Bug:** draft it with the fields of `.github/ISSUE_TEMPLATE/fehler.yml`, with invented test
   data only. After the person has read it:
   `gh issue create --type Fehler --parent <increment> --title "Fehler: …" --body-file …`.
   Set its Team, its Ausführung as the person decides, and *Bereit*, with
   `tools/project/set-field.sh`.
4. **Later increment:** after the person has read it, add the point to that increment's body, or
   as a comment if it is already clarified.
5. When the acceptance is passed and every bug of the increment is closed, close it after the
   person confirms: `gh issue close <increment> --comment …`. The project then sets *Fertig*.
   If it was the theme's last open increment, remind the person of the theme's *Abschluss*
   (`guidelines/tickets.md`): one team member holds it and the team decides whether it passed.
   If it passed, that member closes the theme with a comment on the result and where each finding
   went. If not, the theme stays open: what is missing becomes an increment in it (step 1), and
   the Abschluss is repeated afterwards.

If a GitHub command fails because an issue type or the label `konzept` does not exist yet, do not
work around it. Create the issue without it and tell the person what is missing.
