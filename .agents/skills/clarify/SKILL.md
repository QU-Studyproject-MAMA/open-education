---
name: clarify
description: Interview the team, and the product owner for product questions, until every open question of an increment or task is decided, then record each decision with the GitHub name of whoever made it. Workflow step 2. Use when an increment needs clarifying, when implement finds a gap while reading a task, or when someone asks to go through open questions ("klären", "offene Fragen").
---

# Clarify

The procedure for step 2 of `guidelines/workflow.md`. You prepare and ask; people decide. You
never settle a question yourself, not even a small one.

Your instructions are English. Questions, recommendations and everything you write on GitHub are
German and use glossary terms.

## Read first

1. The ticket with its comments (`gh issue view <n> --json title,body,comments,parent`); when
   comments disagree, the latest one holds. For a task, also its increment.
2. The spec chapters it touches, the glossary, the contract where it is involved,
   `guidelines/toolchain.md` and the ADRs in `adr/`.

## Build the question list

- Collect every point where the ticket leaves more than one reasonable reading, and every
  decision the work needs that nobody has made.
- What can be looked up in code, spec, contract, glossary, toolchain or ADRs, look up. Ask only
  for decisions.
- Mark each question **Produkt** (what the system does for its users: the product owner decides)
  or **Technik** (how it is built: the team decides).

## Ask in rounds

1. Number the questions. Ask at most five per round, the most fundamental first, because their
   answers change the later ones.
2. Each question gets: the question, the options where there are several, your recommendation
   and its reason in one or two sentences.
3. A technical question that needs a real comparison of options goes to `decide`. If the
   increment needs the answer before it can be split, run `decide` now. Otherwise it becomes a
   *Zu entscheiden* item of the task that needs it.
4. "Egal" or "entscheide du" is not a decision. Repeat your recommendation and ask the person to
   confirm it, or to name who decides.
5. After each round, record what was decided and ask the next round. Stop when nothing is open.

## Record

Show the text before it goes out.

- **Increment:** under *Entscheidungen* in the issue body, one line each:
  `- <Entscheidung> (@github-name)`.
- **Task, technical decision:** under *Zu entscheiden* in the task body: add the decision and
  the GitHub names to its item, or add the item if it was not listed.
- **Task, product decision:** as a comment on the task, one line each, with the GitHub name.
- **Repository files** (glossary, ADR, `toolchain.md`) change only by pull request. Record what
  they need in the ticket: new terms with Bezeichner, Bedeutung and Vermeiden; the ADR's
  context, decision and consequences when a decision is hard to reverse, surprising without
  context and a real trade-off. `increment` hands each one to the first task that needs it.
- Only GitHub names, never real names. Never quote people, study material or interviews.

When everything is decided, an increment goes on to step 3 with `increment`. A task returns to
`implement`; remind the author to set its status back to *Bereit*.
