# Saved data

The app has no client data. It saves two records on the device: the game in progress and the
player's record.

## Format

Two JSON entries in the browser's local storage, `scoundrel.game` and `scoundrel.record`.

**Why:** the data is tiny, has a list inside it (the deck), must work offline and must not leave
the device. A CSV file suits none of that.

**What this makes harder:** there is no history of past games, so a wrong total cannot be
recalculated, and nothing moves between devices. Both match the PRD's Out of Scope.

## `cards.screen`

Which screen was last open: `menu` or a game's name (`scoundrel`). Plain text, not JSON. A missing
or unknown value shows the list of games, and a failed write is ignored: nothing of the player's
is in it.

## Other games' records

Each further game keeps its own record in the same fields as `scoundrel.record`, under its own
key, with `bestScore` staying `null` when the game has no score. Keys are defined here when that
game is built.

## Cards

A card is its suit letter (`S`, `C`, `D`, `H`) then its value (2 to 14): `S12` is the queen of
spades. `S` and `C` run from 2 to 14; `D` and `H` from 2 to 10.

## `scoundrel.game`

Present only while a game is in progress.

| Field | Meaning | Scenarios |
|---|---|---|
| `version` | Data format number, starts at 1; separate from the app's version | S22 |
| `id` | New random text for each game, so it is counted once | S28 |
| `moves` | Goes up with every save, so an out-of-date window is noticed | S28 |
| `deck` | Cards not yet dealt, top first | S1, S3, S4, S17, S22 |
| `room` | Four places in screen order; each a card, or `null` once played | S4, S16, S21 |
| `avoidedLast` | Whether the previous room was avoided | S3, S6 |
| `health` | Current health | S7, S13 to S15, S18 |
| `weapon` | Equipped weapon card, or `null` | S8 to S12 |
| `slain` | Monsters on the weapon, oldest first; the last sets the limit | S9, S10, S12 |
| `bareHands` | Whether the bare-hands switch is on | S22 |
| `potionUsed` | Whether a potion has been played in this room | S15, S16, S22 |

Not saved because it follows from the above: how many cards of the room have been played (the
empty places), whether avoiding is allowed (no empty place, `avoidedLast` false, `deck` not
empty), and the score.

## `scoundrel.record`

| Field | Meaning | Scenarios |
|---|---|---|
| `version` | Data format number, starts at 1 | |
| `wins` | Games won | S26 |
| `losses` | Games lost or abandoned | S23, S26 |
| `currentStreak` | Wins in a row up to now | S23, S26 |
| `longestStreak` | Longest run of wins | S26 |
| `lastCounted` | `id` of the last game counted, or `null` | S28 |
| `bestScore` | Highest score of any finished game, or `null` | S25, S27 |

Games played is `wins` plus `losses`.

## When an entry is readable

Every field above must be present with the right type. Nothing missing is filled in with a
default.

- **Game:** `id` is non-empty text; `moves` is a whole number of 0 or more; `room` has four
  places with two to four cards; `health` is a whole number from 1 to 20; `weapon` is `null` or a
  diamond; `slain` is empty without a weapon, and otherwise monsters in strictly falling value;
  the three switches are true or false, and `bareHands` is true only with a weapon; no card appears twice across `deck`, `room`, `weapon` and
  `slain`. The deck's size is not checked.
- **Record:** counts are whole numbers of 0 or more; `currentStreak` is no more than
  `longestStreak`, and `longestStreak` is no more than `wins`; `bestScore` is `null` or a whole number.

An older format number that the app knows is converted to the current one. Only an unknown
number or a failed check counts as unreadable.

## Rules

- The game is saved when it is dealt, and after every card played, every room avoided and every
  change of the switch.
- Before any save or count, the stored game's `id` and `moves` are compared with what this window
  last saw. If they differ, nothing is written and the window reloads the stored state.
- When a game ends or is abandoned, the record is written first, with `lastCounted`; the saved
  game is removed or replaced only after that write succeeds. A saved game whose `id` equals
  `lastCounted` is removed without counting (S28).
- If that write keeps failing, the player may continue without saving the result: the game is
  left uncounted and a new game can start. If an unreadable record is being left in place, an
  ended game is removed or replaced without counting it.
- A saved game that cannot be read is discarded with a message and is not counted.
- An unreadable record is never overwritten without asking. It is asked about each time the app
  opens; games are not counted until the player agrees. The damaged text is copied to
  `scoundrel.record.damaged` before being replaced.
- If a save fails, the app says so and keeps the last good copy.
- A missing best score stays `null`; it is never shown as 0.
- On iPhone, the Home Screen app is the supported place for the record. A Safari tab keeps
  separate storage, and Safari may clear it after a period without visits.
