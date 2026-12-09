---
name: decide
description: Prepare one technical decision for the team (criteria, options with sources, pros and cons, recommendation) and, once the team has decided, record it in the ticket, toolchain.md and an ADR where needed. Use when clarify or implement meets a technical question, when a task lists something under "Zu entscheiden", or when a plan needs a dependency that toolchain.md does not list.
---

# Decide

A technical decision belongs to the ticket that needs it: the increment while it is being
clarified, or a task under *Zu entscheiden*. It never gets a ticket of its own
(`guidelines/workflow.md`). You prepare; the team decides.

Your instructions are English. The note you write is German.

## Prepare

1. State the question in one sentence and the ticket it belongs to.
2. Read `guidelines/toolchain.md` and `adr/`. If they already decide it, stop and say where.
3. Agree on the criteria with the person. Always include:
   - fit with this increment's requirements;
   - how well agents know the technology: maturity, documentation, how common it is;
   - how much can be checked by machine: types, tests, linting;
   - maintenance: release activity, licence compatible with the repository;
   - running it on the team's server;
   - how hard it is to reverse.
4. Find two to four real options, including "nothing new" when the platform or an existing
   dependency could do it.
5. For each option give sources (official documentation, release page), the current version and
   the date you checked, and its pros and cons against each criterion. No claim without a source.
6. Recommend one option, with the reason and what would change your recommendation.

Write it as a German note: a comment on the ticket, or a section of the plan in `implement`
step 6. The person reads it before it goes out.

## After the team has decided

- **Ticket:** the decision with the GitHub names of those who made it, under *Entscheidungen*
  of the increment or *Zu entscheiden* of the task.
- **`toolchain.md`:** one row per dependency (Bereich, Was, Version, Beschlossen: link to the
  ticket or ADR), in the pull request of the task that first uses it.
- **ADR** in the same pull request, when `guidelines/conventions.md` (section 9) calls for one,
  in the form it sets.

Never install or add a dependency before the decision is recorded.
