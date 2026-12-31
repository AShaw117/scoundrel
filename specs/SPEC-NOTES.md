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
| Builds section | Claude Code, Claude Sonnet 5.6 | 2026-12-31 |
| tasks | Claude Code, Claude Sonnet 5.6 | 2026-12-31 |

## Added beyond the PRD, and why

- An app update must not lose a saved game or the record (constitution II): the app is published
  on the web and will be updated in place.
- Before the cross-check, AC-36 to AC-39 in the spec came from FR-5, `SCHEMA.md` and the constitution, not from a PRD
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

## Builds (agreed 2026-12-31)

- Three builds: play; iPhone and offline; saving and record (31 + 2 + 13 = 46 after the
  cross-check).
- AC-39 moved to User Story 4, because it needs saving and the record.
- AC-33 moved to User Story 2 and split: 5-monster layout on the computer at iPhone size, the rest
  on the phone, which cannot load test positions.

## Cross-check (2026-12-31)

Run by Claude Opus, read-only, on the files written by Claude Sonnet 5.6. Found 1 critical, 5
high, 22 medium and 9 low. All were addressed in the documents:

| Findings | What changed |
|---|---|
| C1 | FR-27 to FR-30 added to the PRD and spec |
| H1, M11, M12, M15 | `id` and `moves` checks, write order, damaged-record handling |
| H2, M14 | `app.js` split from `main.js`; test storage and `reset=1` |
| H3, H5, L2, L7 | `SCHEMA.md` readability checks, format conversion, rules |
| H4 | AC-20 and AC-21 marked as built positions; AC-44 added |
| M1 to M10, L6 | Offline, update and release rules (research R3, plan, tasks) |
| M13, M17, M18, M19 | Four decisions: start screen, cost preview, greyed switch, fixed card places |
| M16, M20 | Page-area sizes; AC-22 covers the switch and an avoided room |
| M21, M22, L1, L3, L4, L8 | Tasks reworked |
| L5, L9 | Score of 0, stale text |

A recheck found 1 high, 2 medium and 7 low. All were addressed; the owner decided that a result
which cannot be saved can be given up ("continue without saving").

The five decisions were the owner's. `played` was dropped from `SCHEMA.md`, because fixed places
show how many cards were played.

## Still open

- Builds 2 and 3 merge before their iPhone checks, because publishing happens from `main`. The
  results follow in a second pull request.

- Landscape is assumed unsupported.
- Avoiding a room is assumed to take one tap, although it cannot be undone.

## Build 1 hand check (2026-12-31)

- One tap plays a card; the cost preview (FR-030, AC-42) is removed.
- The one-potion-per-room rule stays; a potion that would not heal says "No effect" (FR-031, AC-47).
- Every monster and weapon card has its own picture from game-icons.net, CC BY 3.0, credited
  (FR-032, AC-48). Constitution 1.1.0 allows licensed art.
