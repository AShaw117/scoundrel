# Changelog

One row per pull request, newest first. Date and time are when it was merged, in UTC. FR numbers
refer to `specs/001-scoundrel-game/spec.md` (the PRD uses the same numbers). "Pending" means
specified but not yet in a pull request. Kept up to date by `/speckit-changelog`.

| Date/time (UTC) | PR | Name of PR | FR# | Changes |
|---|---|---|---|---|
| 2026-12-31 23:02 (open) | [#7](https://github.com/AShaw117/scoundrel/pull/7) | Build 2: play offline from the iPhone Home Screen | FR-025 | The app is set up to open with no connection, with its own Home Screen name and icon<br>About shows the version, and a new version never reloads over a game in progress<br>Publishing to GitHub Pages is set up, with a check before release<br>Covers AC-29 and AC-33, not yet checked by hand<br>Tasks T022 to T027 |
| 2026-12-31 22:57 | [#6](https://github.com/AShaw117/scoundrel/pull/6) | Record the Build 1 results and drop Edge | None | All Build 1 criteria are logged as passed<br>Only Chrome is needed on the computer now<br>AC-34 changed |
| 2026-12-31 22:49 | [#5](https://github.com/AShaw117/scoundrel/pull/5) | Build 1: play a full game on the computer | FR-001 to FR-017, FR-019, FR-020, FR-024, FR-026, FR-029, FR-031, FR-032 | You can play a whole game on a computer, from start screen to score, with one tap per card<br>A different picture for every monster and weapon, stronger-looking as the value rises, with the artists credited<br>A potion that will not heal says "No effect"<br>Covers AC-01 to AC-21, AC-31, AC-32 (partly), AC-34 to AC-36, AC-40, AC-41, AC-43, AC-44, AC-47 and AC-48<br>Tasks T001 to T020 and T045 to T049; some criteria to recheck after the changes |
| 2026-12-31 22:19 | [#4](https://github.com/AShaw117/scoundrel/pull/4) | Phase 5: builds, tasks, acceptance log and cross-check fixes | FR-013, FR-026 to FR-030 | Work split into three builds with 44 tasks (T001 to T044)<br>46 pass or fail checks (AC-01 to AC-46) and a log to record them<br>A start screen, and the health cost shown before you play a monster<br>Safer handling of damaged or unsaved games<br>No app yet |
| 2026-12-31 22:03 | [#3](https://github.com/AShaw117/scoundrel/pull/3) | Phase 4: Spec Kit setup, constitution, spec and plan | FR-013, FR-026 | Project rules, spec with 41 pass or fail checks (AC-01 to AC-41) and technical plan<br>Your weapon is used unless you switch to bare hands<br>Cards are played by tapping twice<br>No record reset, and no list of unreached cards<br>No app yet |
| 2026-12-30 18:51 | [#2](https://github.com/AShaw117/scoundrel/pull/2) | Phase 3: scenarios and saved-data definition | FR-008, FR-017 | 30 example situations with expected results<br>Defines what the app saves<br>You win when there are too few cards for another room |
| 2026-12-30 05:25 | [#1](https://github.com/AShaw117/scoundrel/pull/1) | Phase 1: Scoundrel requirements (PRD) | FR-001 to FR-017, FR-019 to FR-025 | First requirements for the game<br>The potion bonus was left out |
