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
| specify | Claude Code, Claude Sonnet 5.6 (same chat as the earlier steps) | 2026-12-30 |
| clarify | Claude Code, Claude Sonnet 5.6 | 2026-12-30 |
| plan | Claude Code, Claude Sonnet 5.6 | 2026-12-30 |

## Added beyond the PRD, and why

- An app update must not lose a saved game or the record (constitution II): the app is published
  on the web and will be updated in place.
- AC-36 to AC-39 in the spec come from FR-5, `SCHEMA.md` and the constitution, not from a PRD
  scenario.

## Clarify questions and answers

| # | Question | Answer |
|---|---|---|
| 1 | With no undo, what should it take to play a card? | Tap the card twice |
| 2 | How to choose between weapon and bare hands? | A bare-hands switch |
| 3 | How long does the switch stay on? | One fight |
| 4 | Show unreached cards after a game? | No |
| 5 | Allow resetting the record? | No |

## Changed by plan

- `SCHEMA.md` gained `id` and `lastCounted`, because two saved entries cannot be changed in one
  step.
- Publishing needs a GitHub Actions workflow and the Pages source set to "GitHub Actions".

## Still open

- Landscape is assumed unsupported.
- Avoiding a room is assumed to take one tap, although it cannot be undone.
