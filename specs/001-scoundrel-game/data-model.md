# Data model

The saved fields are defined in [`app/data/SCHEMA.md`](../../app/data/SCHEMA.md); they are not
repeated here.

## Entities

- **Card**: text such as `S12`. Suit letter gives the kind: `S`/`C` monster, `D` weapon, `H`
  potion. The number is the value.
- **Game**: the fields of `scoundrel.game`. Exists only while unfinished.
- **Record**: the fields of `scoundrel.record`.

## Validation when reading

- A game is readable only if it has the right version, every card is valid and appears once,
  `room` has 1 to 4 cards, `health` is 1 to 20, and `played` is 0 to 2.
- A record is readable only if it has the right version and its counts are whole numbers of 0 or
  more.
- A missing entry is normal (no game, or a new record). An unreadable one follows AC-37 or AC-38.

## Game states

```text
none ──new game──▶ in progress ──health 0──▶ lost ──▶ record updated, game removed
                        │
                        ├──room finished, too few cards──▶ won ──▶ same
                        └──new game confirmed──▶ abandoned (a loss) ──▶ same, then a new game
```

Within a game, after each card:

1. Health 0 or less: lost.
2. Otherwise, if three cards of a full room have been played: if the card left plus the deck is
   fewer than four, won; if not, deal three, set `played` to 0, `potionUsed` to false and
   `avoidedLast` to false.

## Record updates

| Outcome | wins / losses | currentStreak | longestStreak | bestScore |
|---|---|---|---|---|
| Won | wins + 1 | + 1 | at least currentStreak | higher of old and score |
| Lost | losses + 1 | 0 | unchanged | higher of old and score |
| Abandoned | losses + 1 | 0 | unchanged | unchanged |
