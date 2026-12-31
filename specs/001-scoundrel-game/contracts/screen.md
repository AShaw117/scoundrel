# Contract: screen

## Start screen

Shown when there is no unfinished game: New game, and About (later Record). Nothing is dealt
until New game is tapped (AC-43).

## Main screen, top to bottom

| Area | Shows or does | Criteria |
|---|---|---|
| Top bar | Health, cards left in the deck, About (Record from Build 3), New game button | AC-31 |
| Room | Up to 4 cards in a 2 by 2 grid on a phone, one row on a computer | AC-31, AC-33, AC-34 |
| Weapon | The equipped weapon or "no weapon", labelled "Weapon", with slain monsters overlapped beside it under "Slain monsters" | AC-31, AC-33 |
| Actions | "Avoid room" (disabled when not allowed) and the "Bare hands" switch (greyed out with no weapon) | AC-03, AC-41 |

## Behavior

- Card: first tap selects and highlights it; a second tap on it plays it; tapping another card
  selects that one; avoiding or starting a new game clears the selection (AC-40).
- A mouse click counts as a tap.
- A selected monster shows "Weapon" or "Bare hands" and the health it will cost (AC-42).
- Cards keep their places; a played card leaves an empty space.
- Card taps are ignored for 0.4 seconds after a play or a deal, and so is New game on the
  game-over screen, so a quick second tap does nothing.
- Quick double taps must not zoom the page.
- Each room card shows value, suit and the word Monster, Weapon or Potion; the weapon and slain
  monsters show value and suit under their labels (AC-35).

## Overlays

About (Builds 1 and 2) shows the credit, and the app version from Build 2.

While an overlay is open, only its own buttons work, by pointer or keyboard.

| Overlay | Content | Criteria |
|---|---|---|
| Confirm new game | Asks to give up this game (from Build 3, says it counts as a loss); Confirm and Cancel | AC-23, AC-24 |
| Game over | Won or lost, score, New game | AC-32 |
| Record | Best score ("none" before any game), games, wins, losses, both streaks, credit to Zach Gage and Kurt Bieg, app version | AC-25, AC-35 |
| Saved game damaged | Message, then a new start | AC-37 |
| Record damaged | Asks before replacing it; if declined, games play but are not counted | AC-38 |

If saving fails (storage full or blocked), the app says so, keeps playing and keeps the last good
copy. If the result of a finished or abandoned game cannot be saved, it offers Try again and Continue without
saving this result (AC-45).
If another window has changed the game, this one reloads it (AC-46).
