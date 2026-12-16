# open-education

The Open Education platform: frontend, backend and the rules for building them. Themes,
increments, tasks and bugs are issues here.

## Layout

- `guidelines/`: how we work. Binding for every change.
- `frontend/`, `backend/`: one area each, with its own spec in `spec/`, its own tests and its
  concepts in `konzept/` (user flow, site structure, data model). Each area belongs to one team
  (CODEOWNERS); everything outside them belongs to both.
- `glossar.md`: terms and code identifiers.
- `.agents/skills/`: skills for agents. `tools/spec-check/`: checks the spec against the tests.
  `tools/project/`: sets status and fields in the GitHub project.

## This repository is public

Everything here is public: code, issues, pull requests, comments, commits and CI logs. Never
write personal data (names, e-mail addresses, quotes from study participants or interviews),
study data, credentials or notes about people into any of them. Test data is invented. If you
are unsure whether something may be written, ask instead of writing it.

## Rules

- Read `guidelines/` first; it is binding. Every change follows `guidelines/workflow.md`, every
  ticket `guidelines/tickets.md`.
- Start a task or bug with the skill `implement`. Plan an increment with `increment` and
  `clarify`.
- Humans make every decision. When one is missing, stop and ask; do not assume.
- You may run git and work on issues and pull requests. You act for the author, who is
  responsible for everything you do: show them what goes out in their name (commits, PR texts,
  comments) before it goes out.
- Commit with the author's GitHub name and GitHub `noreply` e-mail address, never a real name or
  personal e-mail address.
- Spec, guidelines and glossary are German. Code identifiers and skill instructions are English.
- A task belongs to one area. Do not change another area's spec, code or tests in it.
- No dependency that is not listed in `guidelines/toolchain.md`.
- Issues, comments and PR texts you write start with: "Automatisch erstellt von <model> mit
  <tool>, im Auftrag von @<name>."

## Check

Node.js 24 or newer. Name the area with `--dir`.

- `node tools/spec-check/src/cli.ts check --dir frontend`
- `node tools/spec-check/src/cli.ts next 31 --dir backend`, `cite 31.4 --dir backend`
- `node --test tools/spec-check/test/*.test.ts`
