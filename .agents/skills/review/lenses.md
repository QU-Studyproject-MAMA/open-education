# Lenses

One lens per standard. Apply a lens when its trigger matches the diff. A finding from a lens
names the lens item as its rule and still needs its triggering input.

Rules for a specific framework go into `stacks/<name>.md` next to this file, once
`guidelines/toolchain.md` names that framework. Read the stack file of every framework the diff
touches.

## Tests

Trigger: any change to code or tests.

- A test checks behaviour at a public interface, not internal calls or private state.
- A test fails when the behaviour it names breaks. Remove the code under test in your head: does
  the test notice?
- Only systems outside the area are mocked.
- Edge values from the requirement are tested: limits, empty input, missing permission.
- No test was weakened, skipped or deleted to get green.

## Security

Trigger: input from users or other systems, sign-in, permissions, files, queries, secrets,
dependencies.

- Every operation checks who may call it, on the server side.
- Input is validated before use; queries are parameterised; file names and paths from users are
  checked before use.
- No secret, token or password in code, tests, logs or configuration in the repository.
- Error messages reveal no internals or data of other users.

## Data integrity

Trigger: writes to storage, migrations, imports, concurrent changes, deletion.

- A write that spans several records succeeds completely or not at all.
- Two concurrent changes to the same record cannot silently overwrite each other.
- Deletion and versioning keep references valid, for example a building block used in a seminar.
- Migrations run on existing data and can be undone or are marked as one-way in *Merge-Risiko*.

## Accessibility

Trigger: any change to the user interface.

- Every control works with the keyboard alone, in a sensible order, with a visible focus.
- Every control and image has a name for screen readers; form fields have labels and their
  errors are announced.
- Contrast meets the level the spec sets. While the spec sets none, report low contrast under
  *Vermutungen*.
- Nothing relies on colour alone.

## Maintainability

Trigger: any change to code.

- Names follow the glossary's Bezeichner.
- No duplicated logic that already exists in the area.
- No dead code, no commented-out code, no TODO without a ticket number.

## Architecture

Trigger: new modules, new dependencies between modules or areas, changes to the contract.

- The frontend talks to the backend only through operations of the contract.
- The change respects the area boundary: no code, spec or tests of the other area.
- No new dependency direction that the existing structure does not have, without a decision in
  the task.

## Performance

Trigger: lists, search, loops over stored data, files, pages that load data.

- No query per item in a loop where one query would do.
- Lists that can grow are not loaded whole. If limiting them needs visible behaviour the spec
  does not have, such as pages, report the gap under *Vermutungen*.
- Large files are streamed, not loaded whole into memory.
