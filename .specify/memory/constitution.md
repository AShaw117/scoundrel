# Scoundrel Constitution

## Core Principles

### I. The SPEC comes first

Every feature MUST trace to a requirement or scenario in `prd/PRD.md`. A change in behavior MUST
be written there and in the spec before it is built. Anything listed as Out of Scope MUST NOT be
built.

### II. Offline and self-contained

After the first load, everything MUST work with no connection, including from the iPhone Home
Screen. The app MUST NOT load fonts, scripts, images or anything else from another site. An
update to the app MUST NOT lose a saved game or the record.

### III. The player's data stays on the device

There are no accounts, no server that stores data, and no analytics or tracking. Saved data MUST
follow `app/data/SCHEMA.md`. A game counts exactly once, and unreadable or missing values are
never guessed.

### IV. The rules are exact and testable

The game rules MUST be kept separate from the screen, so they can be tested on their own. Any
starting position in a PRD scenario MUST be reproducible, without touching the player's real
saved game or record. A scenario passes only when its stated result is observed.

### V. Keep it simple

Plain static files that GitHub Pages can serve as they are: no build step and no third-party
code in the app. A new tool, library or abstraction needs a written reason in the plan.

## Constraints

- Runs in Safari on a current iPhone (added to the Home Screen) and in Chrome and Edge on Windows.
- Readable and usable by touch on a phone screen, and by mouse on a computer screen.
- Art is made for this app or used under a licence that allows it, with its artists credited.
  The designers, Zach Gage and Kurt Bieg, are credited.
- The repository and site are public: no personal information or secrets in either.

## Development Workflow

- Work is built one small build at a time; the next starts only when the current one passes.
- Each acceptance criterion's result is recorded in `app/ACCEPTANCE.md`. A failure or a blocked
  check is recorded as such, never removed.
- The project is solo, so the builder tests. Hand checks happen in a later session, a second AI
  model gives another opinion, and the record says the check was not independent.
- Every change reaches `main` through a pull request, with a row in `app/CHANGELOG.md`.

## Governance

This constitution overrides other practices. An amendment is made in this file through a pull
request, states why, and raises the version: major for removing or redefining a principle, minor
for adding one, patch for wording. The plan and every analyze run are checked against it.

**Version**: 1.1.0 | **Ratified**: 2026-12-30 | **Last Amended**: 2026-12-31 (licensed art allowed,
so cards can have detailed pictures)
