# Implementation Plan: Scoundrel

**Branch**: `001-scoundrel-game` | **Date**: 2026-12-30 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `specs/001-scoundrel-game/spec.md`

## Summary

A single-screen card game written in plain HTML, CSS and JavaScript, published from `app/` to
GitHub Pages. A service worker stores every file on the device so it runs offline. The rules are
functions with no screen or storage code, tested by a page in the browser.

**The hard part** is offline use together with updates. The stored copy is what makes the app open
with no connection, but it can also keep serving an old version forever. See research.md, R3.

## Technical Context

**Language/Version**: HTML, CSS and JavaScript (ES modules), as current Safari, Chrome and Edge run them

**Primary Dependencies**: none

**Storage**: browser local storage, two entries, per `app/data/SCHEMA.md`

**Testing**: a test page opened in a browser (Node is not installed); a Python script checks the
offline file list; hand checks on iPhone and Windows

**Target Platform**: Safari on a current iPhone (Home Screen), Chrome and Edge on Windows

**Project Type**: static web app (installable, offline)

**Performance Goals**: a tap shows its result at once; no network use during play

**Constraints**: offline after first load; no build step; no third-party code; portrait phone and
1280 by 720 window without scrolling

**Scale/Scope**: one player, one screen with two overlays (record, confirmation), 44 cards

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
└── tasks.md            # Phase 5, not created yet
```

### Source Code (repository root)

```text
app/                        # published as it is
├── index.html
├── styles.css
├── manifest.webmanifest
├── sw.js                   # offline copy and updates
├── icons/                  # original icon PNGs
├── js/
│   ├── rules.js            # game rules, no screen or storage
│   ├── storage.js          # reads and writes the two saved entries
│   ├── ui.js               # draws the screen and handles taps
│   ├── art.js              # original card art as inline drawings
│   └── main.js             # starts the app, registers sw.js
└── data/SCHEMA.md
tests/                      # not published
├── index.html              # runs the rule and storage tests
├── positions.js            # each scenario's starting position
├── play.html               # opens the app at a scenario position
└── check_release.py        # offline file list matches the files in app/
.github/workflows/pages.yml # publishes app/
```

**Structure Decision**: one static app in `app/`, with tests beside it so they are never published.

## Release rule

Every change to a published file also raises the version in `app/sw.js`. `tests/check_release.py`
fails if a file is missing from the offline list, or if app files differ from `main` and the
version does not.

## Complexity Tracking

No violations.
