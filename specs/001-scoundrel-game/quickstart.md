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

Check AC-34 and AC-35 in both Chrome and Edge.

## On the iPhone (published site)

1. Open the GitHub Pages address in Safari, then Share, then Add to Home Screen.
2. Open it from the Home Screen while still online.
3. Turn on airplane mode, close the app fully and reopen it (AC-29, AC-30).
4. Part-way through a game, close and reopen it (AC-22).
5. Check the screen fit and taps (AC-33, AC-40).
6. For AC-39, note the version on the record screen, publish a new version, open the app online
   and compare the version, game and record.

Damaged-data criteria (AC-37, AC-38) are checked on the computer through the tests.

Record each result in `app/ACCEPTANCE.md`.
