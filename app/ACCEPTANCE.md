# Acceptance log

One row per acceptance criterion in `specs/001-scoundrel-game/spec.md`. This is a solo project, so
the builder tests: hand checks are done in a later session, a second AI model gives another
opinion, and the result is **not an independent check**. Every result records who checked and
when. A criterion that can't pass is marked **fail** or **blocked** with the reason; rows are never
deleted. Test steps are in `specs/001-scoundrel-game/quickstart.md`.

| Criterion | Build | Result | Checked by | Date | Notes |
|---|---|---|---|---|---|
| AC-01 A new game | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-02 The deck's contents | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-03 Avoid a room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-04 Face a room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-05 No avoiding once started | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-06 Avoiding comes back | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-07 Bare-handed | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-08 With a weaker weapon | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-09 With a stronger weapon | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-10 The weapon limit is strictly lower | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-11 Choosing not to use the weapon | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-12 A new weapon replaces the old one | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-13 Healing | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-14 Healing stops at 20 | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-15 Second potion in a room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-16 A potion carried to the next room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-17 Killed | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-18 Exactly zero is death | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-19 Killed by the last monster | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-20 Too few cards for another room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-21 Just enough cards for one more room | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-22 Resume exactly | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-23 Abandon a game | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-24 Cancel abandoning | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-25 No games yet | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-26 Streaks | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-27 Best score includes lost games | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-28 A finished game counts once | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-29 Open with no connection | 2 | Pass | Andrew Shaw | 2027-01-01 | iPhone and computer, published site |
| AC-30 Record kept offline | 3 | Pass | Andrew Shaw | 2027-01-01 | iPhone, airplane mode, version 5 |
| AC-31 What the game screen shows | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-32 End of a game | 1 | Pass | Andrew Shaw | 2027-01-01 | "Adds no loss" checked with the record in Build 3 |
| AC-33 iPhone screen | 2 | Pass | Andrew Shaw | 2027-01-01 | 5-monster layout: AI pre-check only |
| AC-34 Computer screen | 1 | Pass | Andrew Shaw | 2026-12-31 | Chrome; Edge no longer required |
| AC-35 Dungeon look and credit | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-36 Where avoided cards go | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-37 Damaged saved game | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-38 Damaged record | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-39 An update keeps my data | 3 | Pass | Andrew Shaw | 2027-01-01 | iPhone, update from version 5 to 6 |
| AC-40 One tap plays | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-41 Bare-hands switch | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-42 The cost shows before playing | 1 | Removed | | 2026-12-31 | Removed from the spec after the hand check |
| AC-43 Start screen | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-44 How a real game is won | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-45 Saving fails | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-46 Two windows | 3 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-47 A potion that will not heal says so | 1 | Pass | Andrew Shaw | 2026-12-31 |  |
| AC-48 A picture for every card | 1 | Pass | Andrew Shaw | 2027-01-01 | New art |
| AC-49 No About section and no credits | 2 | Pass | Andrew Shaw | 2027-01-01 |  |
| AC-50 A list of games | 4 | | | | |
| AC-51 Leaving a game keeps it | 4 | | | | |
| AC-52 Reopening where I was | 4 | | | | |
| AC-53 The update keeps Scoundrel | 4 | | | | |
| AC-54 A deal can be recreated | 4 | | | | |
| AC-55 One deck for every game | 4 | | | | |
| AC-56 Classic card faces | 4 | | | | |
| AC-57 Undo | 4 | | | | |
| AC-58 Each game has its own record | 4 | | | | |
| AC-59 Scoundrel has no undo | 4 | | | | |

---

## Build 1

### AI pre-check (not the hand check)

Claude Code (Claude Sonnet 5.6, which also built it), 2026-12-31. App served with
`python -m http.server 8000` and run in the Claude desktop app's built-in browser.

- **Test page:** 44 of 44 checks passed. They cover AC-01 to AC-21, AC-36, AC-44 and the rules of
  AC-41 and AC-42, plus screen checks for AC-31, AC-32, AC-40 to AC-43.
- **Screen fit:** measured at page areas of 375 by 730 and 1280 by 630, also 375 by 667 and 320 by
  568, with 13 monsters on the weapon: no scrolling either way. On the narrow sizes the slain
  monsters overlap closely and only the last one is fully readable.
- **Whole games:** two played through the screen, both lost; health matched the announced cost in
  every fight. Winning was checked on the test page and with AC-32's position.
- **Console:** no errors from the finished app.
- **Not checked by the AI:** Chrome itself (AC-34), a real phone (including double-tap zoom),
  and AC-35's look, which needs a person's judgment.
- **AC-32:** partial until Build 3, when "adds no loss" can be checked.

**After the hand-check changes:** 44 of 44 checks passed, now including AC-40, AC-47 and AC-48's
"every picture is different"; AC-42 is gone. No scrolling at 375 by 730, 1280 by 630 and 320 by 568.
Three games played through the screen with one tap per card. Whether higher cards look stronger
needs a person's judgment.

### Hand check

Andrew Shaw, 2026-12-31, on pull request 5 as it stood before the changes below: "Everything
worked, but a few fixes to make." The browser was not named. Not an independent check (solo
project). The passes in the table are from that report.

Changes asked for, made the same day: one tap plays a card; a picture for every monster and weapon
card; a potion that appeared not to work. The last was the one-potion-per-room rule working, with
nothing on screen to say so; the card now says "No effect".

**Recheck, same day, in Chrome on a laptop:** "everything worked". AC-34, AC-35, AC-40, AC-47 and
AC-48 pass. Edge was dropped from the requirements at the same time.

Pull request 5 was merged before this recheck was written down.

### Second model opinion

Claude Opus, 2026-12-31, reading the code at pull request 5 without running it. It does not
replace the hand check.

- **Verdict:** no rule errors; nothing critical or high; 6 medium and 4 low findings.
- **All ten fixed the same day** (by Claude Sonnet 5.6): a quick extra tap could skip the result
  or select a card; the keyboard reached buttons behind a pop-up; double taps could zoom on empty
  areas; the weapon and slain monsters had no labels; tests missed the weapon limit and the
  shuffle and had loose screen checks; the top bar overflowed at 320 wide; a crowded slain pile
  printed over itself; a changelog time was stale.
- **After the fixes:** 44 of 44 checks passed. Opus has not reviewed the fixes.

---

## Build 2

### AI pre-check (not the hand check)

Claude Code (Claude Sonnet 5.6, which also built it), 2026-12-31. App served with
`python -m http.server` and run in the Claude desktop app's built-in browser (not Chrome itself).

- **Release check:** `tests/check_release.py` passed: version 1, 12 files stored for offline use.
- **Test page (Build 1 regression):** 44 of 44 checks passed.
- **AC-33, computer part:** at 375 by 730, the 5-monster position showed everything with no
  scrolling.
- **AC-29, computer part:** with the server stopped, the app reopened and a whole game played to
  its score.
- **Updates:** a raised version replaced the old copy and showed on the start screen. During a game
  the new copy was stored without reloading, and the room stayed as it was.
- **Not checked:** Chrome itself, publishing, and anything on the iPhone.

### Second model opinion

Claude Opus, 2026-12-31, reading the code of pull request 7 and trying the release check in a copy,
without running the app. It does not replace the hand check.

- **Verdict:** nothing critical or high; 3 medium and 8 low findings.
- **Fixed the same day** (by Claude Sonnet 5.6): an emptied offline copy was never stored again; the
  publish step did not check that the version was raised; a branch behind `main` passed the check;
  repeated or commented-out entries in the offline list passed it.
- **Left:** file names inside the app's files are not checked; a listed dotfile would not be
  published; a brief mix of old and new files after publishing is possible; a skipped reload is not
  retried (revisit in Build 3); no connection gives an unclear error from the check; one stale line
  in `research.md` R3.
- **After the fixes:** the release check passed and failed as expected on each case, and an emptied
  offline copy was stored again in the desktop app's built-in browser. Opus has not reviewed the fixes.

Pull request 7 was merged before this review and before the Chrome check. Its publish run failed
because GitHub Pages was not yet set up.

### Hand check

Andrew Shaw, 2027-01-01, on the published app (version 2): "Everything worked on phone and
computer." The iPhone model was not named, and the Build 1 criteria were not rerun one by one.
Not an independent check (solo project).

### Removing About (version 3)

AI pre-check by Claude Code (Claude Sonnet 5.6, which made the change), 2027-01-01, in the desktop
app's built-in browser: 45 of 45 checks passed, including AC-49; the start screen fit at 320 by 568
and 375 by 667. Not yet checked by hand. The passes above were recorded on version 2.

---

## Build 3

### AI pre-check (not the hand check)

Claude Code (Claude Sonnet 5.6, which also built it), 2027-01-01, version 5. App served with
`python -m http.server` and run in the Claude desktop app's built-in browser (not Chrome itself).

- **Release check:** `tests/check_release.py` passed: version 5, 13 files stored for offline use.
- **Test page:** 70 of 70 checks passed: the earlier 45 and 25 new ones for AC-22 to AC-28, AC-32's
  "adds no loss", AC-37, AC-38, AC-45, AC-46, the reading checks in `SCHEMA.md` and the reload rule.
  With the out-of-date-window guard removed on purpose, the AC-46 check failed as it should.
- **On screen, at 320 by 568:** AC-33's position with the Record button, the failed-save,
  damaged-record and damaged-game pop-ups, and the record screen.
- **AC-46:** with two tabs, finishing in one sent the other to the start screen; counted once.
- **AC-39, computer part:** a temporary version 6 reloaded the app over a saved game; the game was
  unchanged.
- **AC-30, computer part:** with the server stopped, the app reopened, a game was finished, and the
  record still showed it after another reload.
- **Screen fit (AC-33, AC-34):** no scrolling at 375 by 730 or 1280 by 630.
- **Console:** no errors on the test positions checked.
- **Not checked:** Chrome itself, a real device that refuses to save, the "Not saved" line's effect
  on an iPhone, and anything else on the iPhone (AC-30, AC-39, SC-004).
- **Hand check:** not done at the time; see below.

The skipped update reload from the Build 2 review is now tried again after a later tap.

### Second model opinion

Claude Opus, 2027-01-01, reading the Build 3 code before it was committed, without running the test
page or the app. It does not replace the hand check.

- **Verdict:** nothing critical or high; 2 medium and 6 low findings.
- **Fixed the same day** (by Claude Sonnet 5.6): no test proved the record is written before the game
  is removed; the reload rule and the other-window listener had no tests; a double tap could answer a
  new pop-up; a crafted damaged entry could hang the app; the damaged-game message claimed a removal
  that might have failed; the give-up warning could be wrong after "Keep it"; one weak test.
- **Left:** a second damaged record replaces the first copy kept aside, which is what `SCHEMA.md` says.
- **After the fixes:** 70 of 70 checks passed and the release check passed. Opus has not reviewed the
  fixes.

### Hand check

Andrew Shaw, 2027-01-01, on branch `build-3` (version 5) served from the computer, before merging:
"All passed." The steps covered AC-22 to AC-28, AC-32's "adds no loss", AC-37, AC-38, AC-45,
AC-46, AC-48 and AC-49 on the test positions and the app. The steps asked for Chrome; the browser
was not named in the report. Not an independent check (solo project).

AC-30 and AC-39 wait for publishing and the iPhone (T043, T044).

### iPhone check

Andrew Shaw, 2027-01-01, on the published app. The iPhone model was not named. Not an independent
check (solo project).

- **Version 5:** opened from the Home Screen; "1-4 all passed": AC-30 (a game finished in airplane
  mode was still in the record after reopening) and SC-004 (10 closes and reopens during a game
  changed nothing), then a game was left part-way.
- **Version 6:** published with the app closed (pull request 12). "Yes, all unchanged": the new
  version showed, with the same game and record (AC-39).

### Full acceptance pass

AI pre-check (not the hand check) by Claude Code (Claude Sonnet 5.6), 2027-01-01, on `main` at
version 6, served from the computer in the desktop app's built-in browser.

- **Passed again:** the release check; 70 of 70 test checks, which cover AC-01 to AC-28, AC-31,
  AC-32, AC-36 to AC-38, AC-40, AC-41 and AC-43 to AC-49 (AC-35 and AC-48 only in part: labels and
  different pictures, not how they look).
- **Measured again:** AC-33's position at 375 by 730 and AC-34's size 1280 by 630, no scrolling.
- **Not rerun by the AI:** AC-29, AC-30 and AC-39, which rest on the hand checks.
- **By hand:** every criterion in the table has a pass, but they were recorded build by build, not
  rerun in one sitting. AC-35 was last passed before the new art and the removal of credits, and
  AC-33's iPhone part before the Record button was added.

### Build 3 summary

- **What AI got wrong:** the first version had no test for the order of writing the record and
  removing the game, or for the reload rule, and a double tap could answer a new pop-up. The second
  model's review found these; they were fixed before the merge.
- **Broken in earlier builds:** nothing found.
- **Failing criteria:** none.
- **Future work:** none planned. A second damaged record replaces the first copy kept aside, as
  `SCHEMA.md` says; a numbered copy would keep both.

---

## Build 4

### AI pre-check (not the hand check)

Claude Code (Claude Sonnet 5.6, which also built it), 2027-01-01, version 7, served from the computer
in the desktop app's built-in browser (not Chrome itself).

- **Release check:** passed: version 7, 18 files stored for offline use.
- **Test page:** 84 of 84 checks passed: the earlier 70 (one changed to expect the shared shuffle)
  and 14 new ones for AC-50 to AC-59 and the review's fixes.
- **AC-53, computer part:** version 6 installed with a game and record, then Build 4 swapped in at
  the same address. The app reloaded as version 7 on the same game; both saved entries were identical.
- **AC-56:** all 52 faces and the back, ten to a row at 375 wide, rank and suit readable.
- **Screen fit:** the game with the new Games button fits 320 by 568 with no scrolling.
- **Not checked:** Chrome itself, the iPhone, and AC-50 to AC-52 by tapping on a real device.
- **Hand check:** not done.

### Second model opinion

Claude Opus, 2027-01-01, reading the Build 4 code without running it. It does not replace the hand
check.

- **Verdict:** nothing serious; 2 medium and 6 low findings.
- **Fixed the same day** (by Claude Sonnet 5.6): a double tap on the list could play a card; a game
  that failed to open could lock the player out; a version 6 player mid-game would land on the list;
  saved games and records shared one format number; replay passed extra arguments; iPhone text
  selection on the new cards.
- **Left for Build 5** (listed in `plan.md`): undo and the two-window check; sharing Scoundrel's
  saving code; low-is-better scores; Spider's duplicate cards.
- **After the fixes:** 84 of 84 checks passed. Opus has not reviewed the fixes.
