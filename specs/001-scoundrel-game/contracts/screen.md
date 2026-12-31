# Contract: screen

## Main screen, top to bottom

| Area | Shows or does | Criteria |
|---|---|---|
| Top bar | Health, cards left in the deck, Record button, New game button | AC-31 |
| Room | Up to 4 cards in a 2 by 2 grid on a phone, one row on a computer | AC-31, AC-33, AC-34 |
| Weapon | The equipped weapon or "no weapon", with slain monsters overlapped beside it | AC-31, AC-33 |
| Actions | "Avoid room" (disabled when not allowed) and the "Bare hands" switch | AC-03, AC-41 |

## Behavior

- Card: first tap selects and highlights it; a second tap on it plays it; tapping another card
  selects that one; avoiding or starting a new game clears the selection (AC-40).
- A mouse click counts as a tap.
- Quick double taps must not zoom the page.
- Each card shows value, suit and the word Monster, Weapon or Potion (AC-35).

## Overlays

| Overlay | Content | Criteria |
|---|---|---|
| Confirm new game | Says it counts as a loss; Confirm and Cancel | AC-23, AC-24 |
| Game over | Won or lost, score, New game | AC-32 |
| Record | Best score ("none" before any game), games, wins, losses, both streaks, credit to Zach Gage and Kurt Bieg, app version | AC-25, AC-35 |
| Saved game damaged | Message, then a new start | AC-37 |
| Record damaged | Asks before replacing it; if declined, games play but are not counted | AC-38 |

If saving fails (storage full or blocked), the app says so and keeps playing.
