# Contract: screen

## Start screen

Shown when there is no unfinished game: New game (and Record from Build 3), with the credit line at the bottom [B2]. Nothing is dealt
until New game is tapped (AC-43).

## Main screen, top to bottom

| Area | Shows or does | Criteria |
|---|---|---|
| Top bar | Health, cards left in the deck, Record (from Build 3), New game button | AC-31 |
| Room | Up to 4 cards in a 2 by 2 grid on a phone, one row on a computer | AC-31, AC-33, AC-34 |
| Weapon | The equipped weapon or "no weapon", labelled "Weapon", with slain monsters overlapped beside it under "Slain monsters" | AC-31, AC-33 |
| Actions | "Avoid room" (disabled when not allowed) and the "Bare hands" switch (greyed out with no weapon) | AC-03, AC-41 |

## Behavior

- Card: one tap plays it (AC-40).
- A mouse click counts as a tap.
- A monster's cost is not shown before it is played.
- A potion that would not heal shows "No effect" on the card (AC-47).
- Cards keep their places; a played card leaves an empty space.
- Card taps are ignored for 0.4 seconds after a play or a deal, and so is New game on the
  game-over screen, so a quick second tap does nothing.
- Quick double taps must not zoom the page.
- Each room card shows value, suit and the word Monster, Weapon or Potion; the weapon and slain
  monsters show value and suit under their labels (AC-35).
- Every monster and weapon card has its own picture (AC-48). The start screen credits the artists (AC-49).

## Overlays

There is no About pop-up (AC-49). The credit line reads: "Game by Zach Gage and Kurt Bieg. Art
from game-icons.net by Lorc, Delapouite, Carl Olsen, Caro Asercion, Skoll and Cathelineau,
recoloured, CC BY 3.0 (creativecommons.org/licenses/by/3.0). Version N."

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
