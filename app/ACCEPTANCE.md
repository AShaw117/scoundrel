# Acceptance log

One row per acceptance criterion in `specs/001-scoundrel-game/spec.md`. This is a solo project, so
the builder tests: hand checks are done in a later session, a second AI model gives another
opinion, and the result is **not an independent check**. Every result records who checked and
when. A criterion that can't pass is marked **fail** or **blocked** with the reason; rows are never
deleted. Test steps are in `specs/001-scoundrel-game/quickstart.md`.

| Criterion | Build | Result | Checked by | Date | Notes |
|---|---|---|---|---|---|
| AC-01 A new game | 1 | | | | |
| AC-02 The deck's contents | 1 | | | | |
| AC-03 Avoid a room | 1 | | | | |
| AC-04 Face a room | 1 | | | | |
| AC-05 No avoiding once started | 1 | | | | |
| AC-06 Avoiding comes back | 1 | | | | |
| AC-07 Bare-handed | 1 | | | | |
| AC-08 With a weaker weapon | 1 | | | | |
| AC-09 With a stronger weapon | 1 | | | | |
| AC-10 The weapon limit is strictly lower | 1 | | | | |
| AC-11 Choosing not to use the weapon | 1 | | | | |
| AC-12 A new weapon replaces the old one | 1 | | | | |
| AC-13 Healing | 1 | | | | |
| AC-14 Healing stops at 20 | 1 | | | | |
| AC-15 Second potion in a room | 1 | | | | |
| AC-16 A potion carried to the next room | 1 | | | | |
| AC-17 Killed | 1 | | | | |
| AC-18 Exactly zero is death | 1 | | | | |
| AC-19 Killed by the last monster | 1 | | | | |
| AC-20 Too few cards for another room | 1 | | | | |
| AC-21 Just enough cards for one more room | 1 | | | | |
| AC-22 Resume exactly | 3 | | | | |
| AC-23 Abandon a game | 3 | | | | |
| AC-24 Cancel abandoning | 3 | | | | |
| AC-25 No games yet | 3 | | | | |
| AC-26 Streaks | 3 | | | | |
| AC-27 Best score includes lost games | 3 | | | | |
| AC-28 A finished game counts once | 3 | | | | |
| AC-29 Open with no connection | 2 | | | | |
| AC-30 Record kept offline | 3 | | | | |
| AC-31 What the game screen shows | 1 | | | | |
| AC-32 End of a game | 1 | | | | |
| AC-33 iPhone screen | 2 | | | | |
| AC-34 Computer screen | 1 | | | | |
| AC-35 Dungeon look and credit | 1 | | | | |
| AC-36 Where avoided cards go | 1 | | | | |
| AC-37 Damaged saved game | 3 | | | | |
| AC-38 Damaged record | 3 | | | | |
| AC-39 An update keeps my data | 3 | | | | |
| AC-40 Tap twice to play | 1 | | | | |
| AC-41 Bare-hands switch | 1 | | | | |
| AC-42 The cost shows before playing | 1 | | | | |
| AC-43 Start screen | 1 | | | | |
| AC-44 How a real game is won | 1 | | | | |
| AC-45 Saving fails | 3 | | | | |
| AC-46 Two windows | 3 | | | | |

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
- **Not checked:** Chrome and Edge themselves (AC-34), a real phone (including double-tap zoom),
  and AC-35's look, which needs a person's judgment.
- **AC-32:** partial until Build 3, when "adds no loss" can be checked.

### Hand check

*Not done yet.* Result, Checked by and Date in the table stay blank until it is.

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
