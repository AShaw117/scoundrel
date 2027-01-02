# Quickstart: checking Scoundrel

These steps work once the app is built.

## On the computer

From the repository folder:

```powershell
python -m http.server 8000
```

| Open | Expect |
|---|---|
| `http://localhost:8000/tests/` | Every rule and saving criterion shows pass |
| `http://localhost:8000/tests/play.html?ac=10` | The screen at AC-10's starting position |
| `http://localhost:8000/app/` | The game |

```powershell
python tests/check_release.py
```

Expected: it passes, listing the version and the number of files stored for offline use.

Check AC-34 and AC-35 in Chrome.

**Build 1 changes of 2026-12-31:**

- AC-40: at `play.html?ac=40`, tap 5♦ once; it is equipped at once.
- AC-47: at `play.html?ac=47`, play 4♥; 9♥ then says "No effect".
- AC-48: play games and compare the pictures with the owner's sheets; no names on them.
- AC-49: open `/app/`; only the version is at the bottom of the start screen, and neither that
  screen nor a game has an About button.

**Offline and updates on the computer (AC-29):** open `/app/`, stop the server and reload; then
start it again, raise the version and reload to see the new one.

Once the app has been opened on `localhost`, edits stay hidden until the version is raised or the
service worker is removed in the browser's developer tools.

**Build 4:**

- AC-50 to AC-52: at `/app/`, choose Scoundrel, play a card, tap Games, choose it again; then close
  and reopen on the game and on the list. For AC-50's new install use a private window.
- AC-56: open `/tests/cards.html` at a page area 375 wide.
- AC-54, AC-55, AC-57, AC-58: the test page. AC-59: look for an undo button during a game.
- AC-53: on the iPhone, note the game and record before the update, then compare.

## On the iPhone (published site)

1. Open the GitHub Pages address in Safari, then Share, then Add to Home Screen.
2. Open it from the Home Screen while still online.
3. Turn on airplane mode, close the app fully and reopen it (AC-29, AC-30).
4. Part-way through a game, close and reopen it (AC-22). Do this 10 times (SC-004).
5. Check the screen fit and taps while playing (AC-33, AC-40). The 5-monster layout in AC-33 is
   checked on the computer at a page area of 375 by 730, using `tests/play.html?ac=33`.
6. For AC-39, note the version on the record screen, close the app fully, publish a new version, open the app online
   and compare the version, game and record.

Damaged-data criteria (AC-37, AC-38) are checked on the computer through the tests.

**On the computer, with test positions (Build 3):**

- AC-37, AC-38: add `&damaged=game` or `&damaged=record` to a `play.html` address.
- AC-45: add `&fail=1`, play the last card, then try both buttons.
- AC-46: open the same position in two tabs, finish it in one, then tap a card in the other.
- Add `&reset=1` to start a position again, or `&reset=all` to clear all test data.

Record each result in `app/ACCEPTANCE.md`.
