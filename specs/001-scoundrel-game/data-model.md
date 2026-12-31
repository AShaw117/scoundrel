# Data model

The saved fields are defined in [`app/data/SCHEMA.md`](../../app/data/SCHEMA.md); they are not
repeated here.

## Entities

- **Card**: text such as `S12`. Suit letter gives the kind: `S`/`C` monster, `D` weapon, `H`
  potion. The number is the value. In tests, a legal position means no card appears twice.
- **Game**: the fields of `scoundrel.game`. Exists only while unfinished.
- **Record**: the fields of `scoundrel.record`.

## Validation when reading

- The full checks, and conversion of older formats, are in `SCHEMA.md` under "When an entry is
  readable".
- A missing entry is normal (no game, or a new record). An unreadable one follows AC-37 or AC-38.

## Game states

```text
none ──new game──▶ in progress ──health 0──▶ lost ──▶ record updated, game removed
                        │
                        ├──room finished, too few cards──▶ won ──▶ same
                        └──new game confirmed──▶ abandoned (a loss) ──▶ same, then a new game
```

Within a game, after each card:

1. Health 0 or less: lost. A total of no unplayed monsters scores 0, never -0.
2. Otherwise, if three places in the room are empty: if the card left plus the deck is
   fewer than four, won; if not, deal three, put the new cards in the empty places and set
   `potionUsed` and `avoidedLast` to false.

## Record updates

An ended game is not counted if the player continues after a failed save, or is leaving an
unreadable record in place. The saved game is then removed or replaced.

| Outcome | wins / losses | currentStreak | longestStreak | bestScore |
|---|---|---|---|---|
| Won | wins + 1 | + 1 | at least currentStreak | higher of old and score |
| Lost | losses + 1 | 0 | unchanged | higher of old and score |
| Abandoned | losses + 1 | 0 | unchanged | unchanged |
