# Saved data

The app has no client data. It saves two records on the device: the game in progress and the
player's record.

## Format

Two JSON entries in the browser's local storage, `scoundrel.game` and `scoundrel.record`.

**Why:** the data is tiny, has a list inside it (the deck), must work offline and must not leave
the device. A CSV file suits none of that.

**What this makes harder:** there is no history of past games, so a wrong total cannot be
recalculated, and nothing moves between devices. Both match the PRD's Out of Scope.

## Cards

A card is its suit letter (`S`, `C`, `D`, `H`) then its value (2 to 14): `S12` is the queen of
spades. `S` and `C` run from 2 to 14; `D` and `H` from 2 to 10.

## `scoundrel.game`

Present only while a game is in progress.

| Field | Meaning | Scenarios |
|---|---|---|
| `version` | Format number, starts at 1 | S22 |
| `id` | Identifies this game, so it is counted once | S28 |
| `deck` | Cards not yet dealt, top first | S1, S3, S4, S17, S22 |
| `room` | Cards face up and not yet played, in screen order | S4, S16, S21 |
| `played` | How many cards of this room have been played | S5, S21, S22 |
| `avoidedLast` | Whether the previous room was avoided | S3, S6 |
| `health` | Current health | S7, S13 to S15, S18 |
| `weapon` | Equipped weapon card, or `null` | S8 to S12 |
| `slain` | Monsters on the weapon, oldest first; the last sets the limit | S9, S10, S12 |
| `bareHands` | Whether the bare-hands switch is on | S22 |
| `potionUsed` | Whether a potion has been played in this room | S15, S16, S22 |

Not saved because it follows from the above: whether avoiding is allowed (`played` is 0,
`avoidedLast` is false, `deck` is not empty), and the score.

## `scoundrel.record`

| Field | Meaning | Scenarios |
|---|---|---|
| `version` | Format number, starts at 1 | |
| `wins` | Games won | S26 |
| `losses` | Games lost or abandoned | S23, S26 |
| `currentStreak` | Wins in a row up to now | S23, S26 |
| `longestStreak` | Longest run of wins | S26 |
| `lastCounted` | `id` of the last game counted | S28 |
| `bestScore` | Highest score of any finished game, or `null` | S25, S27 |

Games played is `wins` plus `losses`. `lastCounted` holds the `id` of the last game added to
the record, or `null`.

## Rules

- The game is saved when it is dealt, and after every card played and every room avoided.
- When a game ends, the record is written first, with `lastCounted`, then the saved game is
  removed. A saved game whose `id` equals `lastCounted` is removed without counting, so a game
  is never counted twice (S28).
- A saved game that cannot be read is discarded with a message and is not counted. An unreadable
  record is never overwritten without asking.
- A missing best score stays `null`; it is never shown as 0.
- On iPhone, the Home Screen app and a Safari tab keep separate storage, so each has its own
  record.
