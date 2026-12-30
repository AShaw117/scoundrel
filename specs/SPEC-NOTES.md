# SPEC notes

## Where Spec Kit saves our files

| File | What it is |
|---|---|
| `.specify/memory/constitution.md` | The rules every step follows |
| `specs/001-<name>/spec.md` | What and why, with acceptance criteria |
| `specs/001-<name>/plan.md` | How, including the Builds section |
| `specs/001-<name>/tasks.md` | The tasks, under a heading per build |

## Setup

2026-12-30: `specify` 1.2.2, `specify init --integration claude --script ps` with
`--ignore-agent-tools` (the desktop app has no `claude` command on the path). Cline commands not
installed: solo project, Claude Code only. Added the `speckit-build-adjust` and
`speckit-changelog` skills.

## Which AI tool ran each step

| Step | Tool and model | Date |
|---|---|---|
| constitution | Claude Code, Claude Sonnet 5.6 | 2026-12-30 |

## Added beyond the PRD, and why

- An app update must not lose a saved game or the record (constitution II): the app is published
  on the web and will be updated in place.

## Still open

- None.
