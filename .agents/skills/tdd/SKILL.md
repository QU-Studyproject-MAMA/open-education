---
name: tdd
description: Test-driven implementation for this repository - one failing test at an agreed public interface, then the code that makes it pass, with the test citing its requirement. Use in step 8 of a task, and first thing when fixing a bug.
---

# Test-driven

The procedure for step 8 of `guidelines/workflow.md`. How tests cite requirements is in
`guidelines/conventions.md` and the skill `spec-writing`.

## Tools

The test framework and the commands for each area are listed in `guidelines/toolchain.md`. If
the area has none yet, the choice is a technical decision: if the task lists it under *Zu
entscheiden*, `implement` prepares it with `decide` in step 6. Otherwise stop and ask. Never
install a test framework on your own.

## The loop

Work through the requirements and acceptance criteria of the approved plan, one at a time:

1. **Red.** Write one test for one behaviour at a test entry point from the plan. Name it in
   German after the requirement. Put the citation from
   `node tools/spec-check/src/cli.ts cite <id> --dir <area>` directly above it.
2. Run it and watch it fail, for the reason you expect. A test that passes at once proves
   nothing yet: check whether the behaviour already exists or the test is wrong.
3. **Green.** Write the least code that makes it pass.
4. **Clean up** with all tests green: names from the glossary, no duplication.
5. Once a requirement's test exists, remove its `planned` marker.

## What a good test is here

- **At a public interface:** the user interface as users see it, an operation of the contract,
  an export. Not internal functions, classes or private state.
- **Survives refactoring:** it checks results, not which internal function was called or how
  often.
- **Mocks only what lies outside the area:** the other area across the contract, and external
  services. Never the area's own modules.
- **One behaviour per test,** so a reviewer can see what it proves.

## Existing tests

Change an existing test only if its requirement changed in this task. Otherwise a failing
existing test means the code is wrong: fix the code. Never weaken, skip or delete a test to get
green.

## Bugs

First write a test that reproduces the bug and cites the requirement it breaks, as found in
step 4 of `implement`. See it fail, then fix the code. The failing and the passing run are the evidence for the
pull request.
