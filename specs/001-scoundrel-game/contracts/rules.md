# Contract: rules (`app/js/rules.js`)

No screen, storage or clock. Each function returns a new game and leaves the one passed in
unchanged. `random` returns a number from 0 up to but not including 1.

| Function | Gives back | Rules |
|---|---|---|
| `newGame(random, id)` | A dealt game with that `id` | FR-1 to FR-4 |
| `canAvoid(game)` | True or false | FR-5, FR-6 |
| `preview(game, monster)` | `{ uses: "weapon" or "bare", cost }` | FR-11 to FR-13 |
| `potionHeals(game)` | true when a potion played now would add health | FR-31 |
| `avoid(game, random)` | The game with a new room | FR-5 |
| `weaponUsable(game, monster)` | True or false | FR-12 |
| `play(game, card)` | `{ game, outcome, score }`; `outcome` is `null`, `"won"` or `"lost"` | FR-7 to FR-17 |
| `setBareHands(game, on)` | The game with the switch set; an error if turned on with no weapon | FR-13 |

`play` uses the weapon when it is usable and `bareHands` is off. Fighting any monster turns
`bareHands` off. A call that the rules forbid (avoiding when not allowed, playing a card not in
the room) is an error, not a silent no-op. `room` has four places; a played card leaves `null`,
and new cards fill the empty places. A losing score with no monsters left is 0, never -0.
