---
name: spec-writing
description: Rules for writing and changing the spec in frontend/spec/ or backend/spec/ and for citing requirements in tests. Use whenever you edit a spec file, add or change a test that proves a requirement, or spec-check reports a finding.
---

# Writing the spec

The binding rules are in `guidelines/conventions.md`. Read it before your first spec edit
in a session; this skill is the procedure, the guideline is the law. If the two disagree, the
guideline wins.

Everything you write into the spec is German and uses only terms from the glossary. Your
instructions here are English; your output is not.

Work in the area of your task, `frontend` or `backend`, and pass it to every spec-check call with
`--dir`. Tests cite only requirements of their own area.

## Changing requirements

1. Find the chapter and file the requirement belongs to. If none fits, propose a new
   subchapter file and ask before creating it.
2. Write one requirement per block (paragraph, list item or table row): one obligation with
   "muss", "darf", "dürfen" or "darf nicht", observable at a public interface, with concrete
   values. Recommendations use "sollte" and get no ID.
3. Get the ID from `node tools/spec-check/src/cli.ts next <file-number> --dir <area>`. Put the marker at the
   end of the block: `<!-- req 31.5 -->`. Never renumber.
4. A new requirement whose test is not written yet gets `planned`. Use `review` only when no
   automated test makes sense, and say why in the PR.
5. To remove a requirement, delete the block; spec-check then lists the tests that cite it.
   A requirement that changes meaning is deleted and written anew with a new ID.
6. In the backend, mark where the behaviour behind a contract operation is described:
   `<!-- op operationId -->`.
7. Wording is a decision. Propose it; the author confirms it. Never settle an open product
   question by choosing a wording.

## Citing requirements in tests

- Print the citation with `node tools/spec-check/src/cli.ts cite <id> --dir <area>` and put it in a comment
  directly above the test case: `// req 31.5 #1a2b3c4d`.
- Only tests cite. Production code never carries citations.
- When a test that cites a `planned` requirement exists, remove `planned`.

## When a citation is stale

`cite-stale` means the requirement's wording changed after the test was written.

1. Read the current wording (it is in the finding) and the test.
2. If the test no longer proves the wording, change the test, but only because its requirement
   changed in this task. If the requirement did not change in this task, fix the code instead.
3. Only then replace the citation with the one from the finding.
4. List every stale test you checked in the PR description.

Never update a hash without doing steps 1 and 2.

## Before you finish

Run `node tools/spec-check/src/cli.ts check --dir <area>`. It must report no errors. Fix every warning or
explain it in the PR. `spec-check` cannot tell whether a test really proves what it cites; that
is the reviewer's job, so make it easy: one behaviour per test, named in German after the
requirement.
