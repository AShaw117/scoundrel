# Implementation Plan: Scoundrel

**Branch**: one per build (feature folder `001-scoundrel-game`) | **Date**: 2026-12-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-scoundrel-game/spec.md`

## Summary

A single-screen card game written in plain HTML, CSS and JavaScript, published from `app/` to
GitHub Pages. A service worker stores every file on the device so it runs offline. The rules are
functions with no screen or storage code, tested by a page in the browser.

**The hard part** is offline use together with updates. The stored copy is what makes the app open
with no connection, but it can also keep serving an old version forever. See research.md, R3.

## Technical Context

**Language/Version**: HTML, CSS and JavaScript (ES modules), as current Safari and Chrome run them

**Primary Dependencies**: none

**Storage**: browser local storage, two entries, per `app/data/SCHEMA.md`

**Testing**: a test page opened in a browser (Node is not installed); a Python script checks the
offline file list; hand checks on iPhone and Windows

**Target Platform**: Safari on a current iPhone (Home Screen), Chrome on Windows

**Project Type**: static web app (installable, offline)

**Performance Goals**: a tap shows its result at once; no network use during play

**Constraints**: offline after first load; no build step; no third-party code; portrait phone and
1280 by 630 page area without scrolling

**Scale/Scope**: one player, a start screen, a main screen and overlays (see contracts/screen.md), 44 cards

## Constitution Check

| Principle | How the plan meets it | Before | After design |
|---|---|---|---|
| I. SPEC first | Every module serves a listed FR; nothing from Out of Scope | Pass | Pass |
| II. Offline, self-contained | All files local and cached; saved data is separate from the cache, so updates keep it | Pass | Pass |
| III. Data stays on device | Local storage only; no requests to other sites; unreadable data is never guessed | Pass | Pass |
| IV. Exact, testable rules | `rules.js` is pure; tests set positions directly and use memory or `test.` storage | Pass | Pass |
| V. Keep it simple | No framework, no packages, no build | Pass | Pass |

One thing outside the app: publishing `app/` needs a GitHub Actions workflow using GitHub's own
Pages actions (research.md, R2). It runs on GitHub only and adds nothing to the app.

## Project Structure

### Documentation (this feature)

```text
specs/001-scoundrel-game/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── rules.md
│   └── screen.md
└── tasks.md
```

### Source Code (repository root)

```text
app/                        # published as it is
├── index.html
├── styles.css
├── manifest.webmanifest
├── sw.js                   # offline copy and updates
├── icons/                  # original icon PNGs
├── ACCEPTANCE.md           # results (not part of the app)
├── CHANGELOG.md            # one row per pull request (not part of the app)
├── js/
│   ├── rules.js            # game rules, no screen or storage
│   ├── storage.js          # reads and writes the two saved entries
│   ├── app.js              # start(root, {game, random, storage, newId}); does nothing when imported
│   ├── version.js          # version shown on screen; must match sw.js
│   ├── ui.js               # draws the screen and handles taps
│   ├── art.js              # card pictures as inline drawings
│   └── main.js             # loaded only by index.html: starts the app, registers sw.js
└── data/SCHEMA.md
tests/                      # not published
├── index.html              # runs the rule and storage tests
├── positions.js            # each scenario's starting position
├── play.html               # opens the app at a scenario position
└── check_release.py        # offline file list matches the files in app/
.github/workflows/pages.yml # checks the file list, then publishes app/
.github/workflows/check.yml # runs the whole release check on pull requests
.claude/launch.json         # local server
```

**Structure Decision**: one static app in `app/`, with tests beside it so they are never published.

## Release rule

The app's files are everything in `app/` except `*.md` (`sw.js` does not list itself). Every change to one raises the version in
`app/sw.js` and `app/js/version.js`. `tests/check_release.py` compares the offline list with the
files git tracks, both ways and with exact letter case, rejects a file listed twice, checks the two
versions match, and fails if app files differ from a freshly fetched `origin/main` and the version,
a whole number, is not higher than the one there. Every pull request runs the whole check; the
publishing workflow runs the file and version checks first.

## Builds

Built one at a time, in the spec's priority order. Each starts only when the one before passes.

| Build | Stories | Acceptance criteria | What you can open and test | Count |
|---|---|---|---|---|
| 1 | US1 Play a full game | AC-01 to AC-21, AC-31, AC-32, AC-34 to AC-36, AC-40, AC-41, AC-43, AC-44, AC-47, AC-48 | The whole game on the computer, and the test page | 32 |
| 2 | US2 Offline from the Home Screen | AC-29, AC-33, AC-49 | The published app on the iPhone, with no connection | 3 |
| 3 | US3 Resume and US4 Record | AC-22 to AC-28, AC-30, AC-37 to AC-39, AC-45, AC-46 | Saving, the record, and an update that keeps both | 13 |

| 4 | US5 A collection of games | AC-50 to AC-59 | The list of games; Scoundrel as before; a page showing every card face | 10 |

32 + 3 + 13 + 10 = 58. AC-42 was removed on 2026-12-31.

- Setup and the rules belong to Build 1; polish belongs to Build 3.
- AC-32's "adds no loss" is checked again in Build 3, when the record exists.
- Until Build 3 the app does not keep a game or a record.

### Build 4: shared pieces

Scoundrel moves onto them without any change in how it plays.

| File | Holds |
|---|---|
| `js/deck.js` | A 52-card deck in the existing card text (`S12`), and a seeded shuffle |
| `js/cards.js` | Classic faces and the card back, drawn by the app (no images from elsewhere) |
| `js/history.js` | Undo: a game is its deal plus its list of moves; undo drops the last move and replays |
| `js/stats.js` | The record arithmetic, moved out of `storage.js`; one record per game |
| `js/menu.js` | The list of games and which screen was last open; a game once opened is kept, not rebuilt |

Scoundrel's saved keys and format do not change. New games save under their own keys, defined in
`app/data/SCHEMA.md` when the first one is built. The seed comes from the browser's secure random
numbers. The web address and Home Screen name stay as they are.

### Later builds (planned, not yet specified)

Each gets its criteria and tasks when it starts: 5 Klondike (with drag-and-drop and move
checking), 6 FreeCell, 7 Spider, 8 Golf, 9 TriPeaks, 10 Pyramid.

Settle in Build 5 (from the Build 4 review):

- Saved games need an id and a counter that rises on every save, undo included, so an
  out-of-date window is noticed.
- Move Scoundrel's saving, damaged-record question and retry somewhere the new games can share.
- The record keeps the highest score; Golf may count low as better.
- Spider has two of each card, so its moves must name a column and place, not a card.

## Complexity Tracking

No violations.
