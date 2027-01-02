# Tasks: Scoundrel

**Input**: design documents in `specs/001-scoundrel-game/`

**Tests**: included. Constitution IV requires the rules to be testable, and each criterion has a
position that can be reproduced. Write a build's tests before the code they test.

**Format**: `- [ ] ID [P] [Story] description`. `[P]` means it can be done at the same time as its
neighbors (different files). Build one `# Build N` section at a time and stop at its checkpoint.

---

# Build 1: play a full game on the computer

## Phase 1: Setup

- [X] T001 Create `app/index.html` (a single root element, relative addresses, viewport for a phone, loads `js/main.js` as a module) and an empty `app/styles.css`
- [X] T002 [P] Create `tests/index.html`: a test runner with no third-party code that imports modules, runs named checks and lists each as pass or fail with a total
- [X] T003 [P] Create `.claude/launch.json` with a server `scoundrel` running `python -m http.server 8000` from the repository root
- [X] T004 [P] Check that `app/ACCEPTANCE.md` has one row for each of AC-01 to AC-46 with the build number from the Builds section of `plan.md`

## Phase 2: Foundational

- [X] T005 In `app/js/rules.js`, define cards as text (`S`/`C` 2 to 14 monsters, `D` 2 to 10 weapons, `H` 2 to 10 potions, 44 in all), and `newGame(random, id)` with a Fisher-Yates shuffle: health 20, no weapon, `room` four places all filled, `deck` 40, `moves` 0, `avoidedLast`, `potionUsed` and `bareHands` false, per `contracts/rules.md`
- [X] T006 Create `tests/positions.js`: a position for each of AC-03 to AC-22, AC-33, AC-36, AC-40 to AC-42 and AC-44; `22b` is an untouched room straight after an avoided one, AC-31 and AC-34 reuse AC-22, AC-32 reuses AC-20. No card appears twice, unstated cards are filled in so each passes the readability checks in `SCHEMA.md`, and each load gets a new `id`
- [X] T007 In `app/js/app.js`, export `start(root, { game, random, storage, newId })`, which holds the game and redraws through `ui.js`, shows the start screen when there is no game, and does nothing when merely imported; in `app/js/main.js`, call it for the real app, passing `crypto.randomUUID()` as `newId`

## Phase 3: User Story 1, play a full game (P1)

**Goal**: a whole game from deal to score. **Independent test**: the test page, then whole games by hand.

- [X] T008 [US1] In `tests/index.html`, add checks for AC-01 to AC-21, AC-36, AC-44 and the rule parts of AC-41 and AC-42, using `tests/positions.js`; confirm they fail before the rules exist
- [X] T009 [US1] In `app/js/rules.js`, add `canAvoid` (no empty place, `avoidedLast` false, deck not empty) and `avoid` (the four cards go to the bottom in random order, four new ones are dealt)
- [X] T010 [US1] In `app/js/rules.js`, add `weaponUsable` (no monster slain yet, or strictly lower than the last one), `preview`, `setBareHands` (only with a weapon), and `play` for monsters (usable weapon unless `bareHands`; cost never below 0; monster goes on the weapon; any monster fight turns `bareHands` off)
- [X] T011 [US1] In `app/js/rules.js`, extend `play` for weapons (always equips; old weapon and its monsters gone; switch unchanged) and potions (first in a room heals up to 20, later ones do nothing)
- [X] T012 [US1] In `app/js/rules.js`, add the end of a turn in `data-model.md` order: health 0 or less is lost, score minus the monsters not yet played, not counting the killer, and 0 rather than -0; once three places are empty, won if the card left plus the deck is fewer than four (score is health), otherwise fill the empty places and reset `potionUsed` and `avoidedLast`; calls the rules forbid raise an error
- [X] T013 [P] [US1] In `app/js/art.js`, draw original inline SVG art for monsters, weapons and potions
- [X] T014 [US1] In `app/js/ui.js`, draw the start screen and main screen per `contracts/screen.md`: health, deck count, room cards in fixed places (value, suit, the word Monster, Weapon or Potion), weapon with slain monsters overlapped, Avoid room button (disabled when not allowed), Bare hands switch (greyed out with no weapon), New game button
- [X] T015 [US1] In `app/js/ui.js`, add tap twice to play: first tap selects, highlights and, for a monster, shows weapon or bare hands and the cost; second tap on the same card plays; another card moves the selection; avoiding or a new game clears it; card taps are ignored for 0.4 seconds after a play
- [X] T016 [US1] In `app/js/ui.js`, add the game-over overlay (won or lost, score, New game with no confirmation) and a "Give up this game?" confirmation for New game during a game
- [X] T017 [US1] In `app/styles.css`, make the dark dungeon look: 2 by 2 room on a phone and one row on a computer, everything visible without scrolling at page areas of 375 by 730 and 1280 by 630, up to 13 slain monsters overlapped, `touch-action: manipulation`, safe-area margins
- [X] T018 [US1] In `app/js/ui.js`, add an About control crediting Zach Gage and Kurt Bieg (it moves onto the Record screen in Build 3)
- [X] T019 Create `tests/play.html`: `?ac=NN` calls `start` with that position from `tests/positions.js` and no real storage; it must not import `main.js`

## Phase 4: Close Build 1

- [X] T020 Run the test page and each position in `tests/play.html`, and play whole games checking that health, weapon and score are clear without the video (SC-002); record an AI pre-check in `app/ACCEPTANCE.md`
## Phase 4b: Changes from the first hand check

- [X] T045 [US1] Download 26 monster and 9 weapon icons from game-icons.net and record each name and artist in `app/ART-CREDITS.md` (AC-48)
- [X] T046 [US1] In `app/js/art.js`, give each monster and weapon card its own picture, stronger-looking as value rises (FR-032, AC-48); credit the artists and licence in About in `app/js/ui.js` (AC-35)
- [X] T047 [US1] In `app/js/app.js` and `ui.js`, play a card on one tap, with no selecting or cost preview (AC-40); supersedes T015
- [X] T048 [US1] In `app/js/rules.js` add `potionHeals`; in `ui.js` show "No effect" on a potion that would not heal (FR-031, AC-47)
- [X] T049 [US1] Update `tests/positions.js` (AC-47) and `tests/rules.test.js` for T046 to T048, then run them

## Close

- [X] T021 Open the pull request with a changelog row in `app/CHANGELOG.md`; merge only after the hand checks and the second model's opinion are recorded

**Checkpoint 1**: AC-01 to AC-21, AC-31, AC-32 (partial until Build 3), AC-34, AC-35, AC-36, AC-40,
AC-41, AC-43, AC-44, AC-47, AC-48 (32). Hand check in a later session, in Chrome, plus a second AI model's opinion.

---

# Build 2: on the iPhone, offline

## Phase 5: User Story 2, play offline from the Home Screen (P2)

**Goal**: the published app opens from the Home Screen with no connection. **Independent test**: airplane mode.

- [X] T022 [P] [US2] Create original Home Screen icons (180, 192 and 512 pixel PNG) in `app/icons/`
- [X] T023 [P] [US2] Create `app/manifest.webmanifest` (name Scoundrel, standalone, portrait, relative start address) and add it, the Apple touch icon and Home Screen tags to `app/index.html`
- [X] T024 [US2] Create `app/sw.js` per `research.md` R3: a version constant naming a `scoundrel-` cache; store every app file and `./` fresh with `cache.addAll`; `skipWaiting` on install; on activate delete only other `scoundrel-` caches and `clients.claim`; serve from the current cache only, answering page requests with the stored `index.html`
- [X] T025 [US2] Create `app/js/version.js` and show the version in About; in `app/js/main.js`, register `sw.js`, check for a new version on start and when the app becomes visible, and reload once when a new one takes over (not on first install, and only when no game is under way)
- [X] T026 [US2] Create `tests/check_release.py`: the app's files are everything in `app/` except `*.md`; compare them, except `sw.js`, with the list in `sw.js`, except `./`, both ways against `git ls-files` (stage new files first), exact letter case; fail if `version.js` and `sw.js` differ, or if app files differ from a freshly fetched `origin/main` and the version does not, treating no version on `main` as changed (a `--files-only` option skips this last check)
- [X] T027 [P] [US2] Create `.github/workflows/pages.yml`: run `tests/check_release.py --files-only`, then publish `app/` with GitHub's Pages actions on pushes to `main`
- [ ] T028 [US2] Owner step: in the repository's Settings, Pages, set Source to "GitHub Actions"

## Phase 5b: Changes from the second-model review

- [X] T050 [US2] In `app/sw.js`, store the files again when a page request finds the stored copy emptied; raise the version to 2
- [X] T051 [P] [US2] In `tests/check_release.py`, require a higher whole-number version than `origin/main`, ignore commented-out entries and reject repeated ones
- [X] T052 [P] [US2] Add `.github/workflows/check.yml` to run `tests/check_release.py` on every pull request

## Phase 5c: Remove About

- [X] T053 [US2] In `app/js/ui.js`, `app.js` and `styles.css`, remove the About button and pop-up and add the credit line with the version to the start screen (FR-033, AC-49); supersedes T018 and the About part of T025
- [X] T054 [US2] Update `tests/rules.test.js`, raise the version to 3, and check AC-49 and the test page

## Phase 5d: The owner's art

- [X] T055 [US1] Trace the owner's 31 pictures into `app/js/art.js` (FR-032, AC-48); supersedes T045 and T046
- [X] T056 [US2] Remove the credits from the start screen and delete `app/ART-CREDITS.md` (FR-033, AC-49); amend the constitution; raise the version to 4

## Phase 6: Close Build 2

- [ ] T029 Run `tests/check_release.py`, the test page, the AC-33 position at 375 by 730, and in Chrome the offline and update steps in `quickstart.md`; record the AI pre-check, Build 1 regression and a second model's opinion in `app/ACCEPTANCE.md`
- [ ] T030 Open the pull request with a changelog row. The iPhone can only be checked once published, and publishing happens from `main`, so merge after the computer checks, check on the phone, and record the results in a follow-up pull request

**Checkpoint 2**: AC-29, AC-33, AC-49 (3), and every Build 1 criterion still passes.

---

# Build 3: saving and record

## Phase 7: User Story 3, resume an unfinished game (P3)

**Goal**: close and reopen with nothing changed. **Independent test**: close part-way and reopen.

- [X] T031 [US3] In `tests/index.html`, add checks for AC-22 and the reading checks in `SCHEMA.md` (each missing or wrong field, unknown version), using storage keys starting `test.` and removing only those
- [X] T032 [US3] Create `app/js/storage.js`: reads and writes `scoundrel.game` with a key prefix, applying every check and the older-format conversion in `app/data/SCHEMA.md`; reports missing, unreadable and failed writes separately; refuses to write when the stored `id` or `moves` differ from what was last seen
- [X] T033 [US3] In `app/js/app.js` and `main.js`, resume a saved game on start; save on dealing and after every card, avoid and switch change; discard an unreadable game with a message; reload the state on a `storage` event; replace the Build 2 reload rule with: reload unless the last save failed, and not while the game-over screen is showing
- [X] T034 [US3] In `tests/play.html`, use `test.` storage: each position has its own test game and all share one test record. Load a position only on first use or with `&reset=1`; otherwise show what storage holds, including the start screen. `&reset=all` removes every `test.` key. `&fail=1` makes writes fail; `&damaged=game` or `record` stores an unreadable entry first

## Phase 8: User Story 4, keep my record (P4)

**Goal**: best score, games, wins, losses and streaks. **Independent test**: finish and abandon games in a known order.

- [X] T035 [US4] In `tests/index.html`, add checks for AC-23 to AC-28, AC-37, AC-38, AC-45 (storage that refuses writes, including continue without saving) and AC-46 (two stores on the same keys); for AC-37, AC-38 and AC-45 call `start` and check the message and buttons on screen
- [X] T036 [US4] In `app/js/storage.js`, add `scoundrel.record`: every check in `SCHEMA.md`; never overwrite an unreadable one without agreement, and copy it to `scoundrel.record.damaged` first; apply the outcome table in `data-model.md`
- [X] T037 [US4] In `app/js/app.js`, on game end or abandonment write the record with `lastCounted`, and remove or replace the saved game only if that succeeds, or the player continues without saving, or an unreadable record is being left in place; on start remove a saved game whose `id` equals `lastCounted` without counting it
- [X] T038 [US4] In `app/js/ui.js`, add the Record button and screen (best score or "none", games, wins, losses, both streaks, app version)
- [X] T039 [US4] In `app/js/ui.js`, make the New game confirmation say it counts as a loss, and add the damaged-record question, the save-failed message, Try again and Continue without saving this result

## Phase 9: Polish

- [X] T040 Raise the version in `app/sw.js` and `app/js/version.js`, add `js/storage.js` to the list, and run `tests/check_release.py`
- [X] T041 Recheck AC-32 (a new game after game over adds no loss) and rerun every criterion; record the AI pre-check and a second model's opinion in `app/ACCEPTANCE.md`
- [X] T042 Open the pull request with a changelog row; merge after the computer checks
- [X] T043 With a game and record on the iPhone and the app closed, open a small release pull request that only raises the version (with its changelog row), merge it, and check AC-39
- [X] T044 Record the iPhone results (including AC-30 in airplane mode and SC-004) and the full acceptance pass in `app/ACCEPTANCE.md` in a follow-up pull request with its changelog row

**Checkpoint 3**: AC-22 to AC-28, AC-30, AC-37 to AC-39, AC-45, AC-46 (13), then a full pass of all 48.

---

# Build 4: shared pieces and the list of games

## Phase 10: User Story 5, a collection of games (P5)

**Goal**: several games can share one app. **Independent test**: choose Scoundrel from the list,
leave and return; see every card face.

- [X] T057 [US5] In `tests/index.html`, add checks for AC-50 to AC-55 and AC-57 to AC-59, including a fixed expected order for one seed
- [X] T058 [US5] Create `app/js/deck.js` (52 cards, seeded shuffle); make `rules.js` deal from it, taking Scoundrel's 44
- [X] T059 [US5] Create `app/js/cards.js` (classic faces and card back) and `tests/cards.html` showing all of them ten to a row (AC-56)
- [X] T060 [US5] Create `app/js/history.js`: a deal plus moves, with undo back to the deal and none after the game is counted
- [X] T061 [US5] Create `app/js/stats.js` from the record arithmetic in `storage.js`, one record per game, Scoundrel's unchanged
- [X] T062 [US5] Create `app/js/menu.js`: the list of games, a way back to it from Scoundrel, and reopening on the last screen; update `app/data/SCHEMA.md`, `contracts/screen.md` and `quickstart.md`
- [X] T063 [US5] Raise the version, add the new files to `app/sw.js`, run `tests/check_release.py`, and record an AI pre-check and second model's opinion with a rerun of earlier criteria
- [ ] T064 [US5] Open the pull request with a changelog row; merge after the owner's hand check, then check AC-53 on the iPhone

**Checkpoint 4**: AC-50 to AC-59 (10) pass and every earlier criterion still does.

---

## Dependencies and order

- Build 1, then Build 2, then Build 3, then Build 4. In Build 4: T057 first, T058 before the rest. Within Build 1: Setup, Foundational, then the story.
- T008 before T009 to T012. Rules before screen. T031 and T035 before the code they test.
- US4 depends on US3 (both use `storage.js`).

**Can be done together**: T002, T003, T004; T013 alongside the rules; T022, T023, T027.

## Implementation strategy

Build 1 is the smallest useful version: a playable game. Stop at each checkpoint.

## Future builds

Builds 5 to 10 (Klondike, FreeCell, Spider, Golf, TriPeaks, Pyramid) are listed in `plan.md`; their
tasks are added when each starts. Out of Scope (undo in Scoundrel, record reset, seeing unreached cards, rule variants, sync,
sound and the rest) stays out unless the PRD changes first.
