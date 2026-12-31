# Research: Scoundrel

No open unknowns. Points marked **verify** rest on general browser knowledge and are confirmed by
the named check, not yet tested.

## R1. Plain files, no framework

- **Decision**: HTML, CSS and ES modules.
- **Rationale**: one screen; constitution V; nothing to install.
- **Alternatives**: a framework or bundler (needs Node and a build step).

## R2. Publishing `app/`

- **Decision**: a GitHub Actions workflow uploads `app/` to GitHub Pages. In the repository's
  Pages settings the source is set to "GitHub Actions" once.
- **Rationale**: publishing straight from a branch only serves the root or `docs/`, and the app
  lives in `app/`.
- **Alternatives**: move the app to `docs/` (breaks the project layout); publish the root (also
  publishes tests and specs as pages).
- **Note**: all addresses in the app are relative, because the site is served under
  `/scoundrel/`.

## R3. Offline and updates

- **Decision**: a service worker stores all app files under a versioned cache name and serves them
  from it. A new version downloads in the background, takes over at once, deletes the old cache,
  and the page reloads. The reload is safe because the game is saved after every move. Files are
  fetched fresh when stored, so the browser's ordinary cache cannot slip in old ones.
- **Rationale**: opens with no connection; a new version appears on the first open with a
  connection (AC-39), with a brief reload.
- **Alternatives**: network first (slow or hanging on a weak connection); waiting until the app is
  closed (the new version would show only on a later open).
- **Verify**: AC-29 and AC-39 on the iPhone. A Home Screen app may keep its own offline copy
  apart from Safari, so open it from the Home Screen once while online before testing offline.

## R4. Counting a game exactly once

- **Decision**: each game gets an `id`. Ending a game writes the record, including
  `lastCounted`, then removes the saved game. On start, a saved game whose `id` equals
  `lastCounted` is removed without counting.
- **Rationale**: local storage cannot change two entries in one step, and the app can be closed
  between the two (AC-28). Needs both fields added to `SCHEMA.md`.
- **Alternatives**: one entry holding game and record (a damaged game would damage the record).

## R5. Shuffle

- **Decision**: Fisher-Yates using the browser's secure random numbers; the random source can be
  replaced in tests.

## R6. Testing without Node

- **Decision**: `tests/index.html` imports the app's modules and lists each criterion as pass or
  fail. `tests/play.html?ac=10` opens the real screen at a scenario's position, using storage keys
  starting `test.`, so the real game and record are untouched. Both are served locally with
  `python -m http.server` and are not published.
- **Limit**: scenario positions can't be loaded on the published iPhone app. iPhone checks cover
  screen fit, touch, saving, offline and updates; rule results are checked on the computer.

## R7. Art and icons

- **Decision**: card art drawn for this app as inline SVG; Home Screen icons as PNG files made
  for this app. No downloaded art or fonts.
