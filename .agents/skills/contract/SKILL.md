---
name: contract
description: Change the API contract that backend and frontend share, contract-first - operations, fields, error forms and examples, with a check for breaking changes. Use in a task of area Gemeinsam that touches the contract, or when a backend or frontend task finds that the contract lacks something.
---

# Contract

Backend and frontend talk only through the contract. It changes first, in its own task, and the
backend and frontend tasks that use it are blocked by that task (`guidelines/tickets.md`).

## Tools

The contract's folder, format and the tools for linting, examples, types and mocks are listed in
`guidelines/toolchain.md`. If they are not listed yet, choosing them is a technical decision:
if the task lists it under *Zu entscheiden*, `implement` prepares it with `decide` in step 6.
Otherwise stop and ask. Never pick a format or tool on your own.

## When the contract is missing something

In a backend or frontend task you do not change the contract. Stop and tell the author: the
change needs a contract task first, or the increment goes back to step 2.

## Changing the contract

1. **Form only.** The contract holds operations, fields, types, error forms and examples.
   Behaviour behind an operation (who may call it, state changes, what happens to existing data)
   goes into the backend spec, marked with `<!-- op operationId -->`
   (`guidelines/conventions.md`, section 6). What the user interface does with it goes into the
   frontend spec.
2. **Names** of operations and fields are the Bezeichner from the glossary. A new term needs its
   glossary row in the same pull request.
3. **Examples:** every new or changed operation has examples for success and for each error form.
   They are checked against the contract.
4. **Breaking changes:** removing or renaming an operation or field, narrowing a type, a new
   required input field, a changed error form. Avoid them. If one is needed, that is a decision:
   ask, record it in the task, and name every affected caller under *Merge-Risiko*.
5. **Check** with the commands from `toolchain.md`, then run
   `node tools/spec-check/src/cli.ts check --dir backend`. An operation it reports as
   `op-uncovered` is described by the backend task; list it in the pull request.

## Approval

The contract lies outside both areas, so it belongs to both teams: one person from each team
approves the pull request (`guidelines/ci.md`).
