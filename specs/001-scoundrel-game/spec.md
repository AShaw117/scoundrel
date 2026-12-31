# Feature Specification: Scoundrel

**Feature Branch**: `001-scoundrel-game`

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: "Build the app described in prd/PRD.md. Use the Scenarios section as the
acceptance criteria, one per scenario, each written so we can pass or fail it. Use app/data/SCHEMA.md
for the saved data. Add pass/fail criteria for FR-19, FR-20 and FR-24, which have no scenario.
Include an Out of Scope section from the PRD. List every assumption you made and every question you
have."

## Clarifications

### Session 2026-12-30

- Q: With no undo, what should it take to play a card? → A: Tap the card twice
- Q: How should you choose between the weapon and bare hands? → A: A switch for bare hands
- Q: After you switch to bare hands, how long should it stay that way? → A: One fight
- Q: When a game ends, should you see the cards you never reached? → A: No, just the result
- Q: Should you be able to reset your record? → A: No reset

## User Scenarios & Testing *(mandatory)*

AC-01 to AC-30 are PRD scenarios S1 to S30 with the same numbers (a scenario's shared starting
position is written into each one). AC-31 to AC-41 are added here. Cards are written as value and
suit. Unless a criterion says otherwise, health is 20, no weapon is equipped and no potion has been
played in the room.

### User Story 1 - Play a full game (Priority: P1)

I play Scoundrel from the first deal to a score, with the app applying every rule.

**Why this priority**: Without it there is no app.

**Independent Test**: Set up each starting position and play it; then play whole games.

**Acceptance Criteria**:

**AC-01: A new game**

```gherkin
    When I start a new game
    Then health is 20, no weapon is equipped, the room has 4 cards and the deck has 40
```

**AC-02: The deck's contents**

```gherkin
    When a new dungeon is shuffled
    Then it has 26 monsters, 9 weapons and 9 potions, all different
    And no weapon or potion is higher than 10
```

**AC-03: Avoid a room**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    When I avoid the room
    Then a new room of 4 is dealt, the deck has 40 cards and avoiding is not allowed
```

**AC-04: Face a room**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    When I play 3♠, 5♦ and 7♥
    Then 9♣ stays, 3 new cards join it, the deck has 37 and avoiding is allowed
```

**AC-05: No avoiding once started**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    When I play 3♠
    Then avoiding is not allowed
```

**AC-06: Avoiding comes back**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    And I avoided the previous room
    When I play 3 cards of this one
    Then I am allowed to avoid the next room
```

**AC-07: Bare-handed**

```gherkin
    When I fight Q♣ bare-handed
    Then health is 8
```

**AC-08: With a weaker weapon**

```gherkin
    Given 5♦ is equipped and has slain nothing
    When I fight 10♠ with it
    Then health is 15 and 10♠ is on the weapon
```

**AC-09: With a stronger weapon**

```gherkin
    Given 10♦ is equipped and has slain nothing
    When I fight 6♣ with it
    Then health stays 20 and 6♣ is on the weapon
```

**AC-10: The weapon limit is strictly lower**

```gherkin
    Given 10♦ is equipped and the last monster it slew was 6♣
    Then I cannot use it on 6♠ or Q♠
    But I can use it on 5♠
```

**AC-11: Choosing not to use the weapon**

```gherkin
    Given 8♦ is equipped and has slain nothing
    When I fight 2♠ bare-handed
    Then health is 18 and 8♦ can still be used on any monster
```

**AC-12: A new weapon replaces the old one**

```gherkin
    Given 10♦ is equipped with 6♣ on it
    When I play 3♦
    Then 3♦ is equipped with no monsters on it, and 10♦ and 6♣ are gone
```

**AC-13: Healing**

```gherkin
    Given health is 10
    When I play 7♥
    Then health is 17
```

**AC-14: Healing stops at 20**

```gherkin
    Given health is 15
    When I play 9♥
    Then health is 20
```

**AC-15: Second potion in a room**

```gherkin
    Given health is 5
    When I play 4♥ and then 9♥ in the same room
    Then health is 9 and both potions are gone
```

**AC-16: A potion carried to the next room**

```gherkin
    Given health is 10, a potion has been played in this room and 9♥ is the card left over
    When the next room is dealt and I play 9♥
    Then health is 19
```

**AC-17: Killed**

```gherkin
    Given health is 5, K♠ and 9♣ are in the room, and the only other monster not yet played
      is A♠ in the deck
    When I fight K♠ bare-handed
    Then the game is lost with a score of -23
```

**AC-18: Exactly zero is death**

```gherkin
    Given health is 8
    When I fight 8♣ bare-handed
    Then the game is lost
```

**AC-19: Killed by the last monster**

```gherkin
    Given health is 3 and 4♠ is the only monster not yet played
    When I fight 4♠ bare-handed
    Then the game is lost with a score of 0
```

**AC-20: Too few cards for another room**

```gherkin
    Given health is 14, the deck has 2 cards, I have played 2 cards of this room, and 3♥ and
      K♠ are left in it
    When I play 3♥
    Then the game is won with a score of 17 and K♠ and the deck cards are never played
```

**AC-21: Just enough cards for one more room**

```gherkin
    Given the deck has 3 cards, I have played 2 cards of this room, and 5♦ and 6♠ are left
    When I play 5♦
    Then the game continues with a room of 6♠ and 3 new cards, the deck has 0 cards and
      avoiding is not allowed
```

**AC-31: What the game screen shows (FR-19)**

```gherkin
    Given the game in AC-22
    When I look at the screen
    Then I see health 11, every card left in the room, 7♦ with 5♣ on it, the number of cards
      in the deck, whether I can avoid, and whether the bare-hands switch is on
```

**AC-32: End of a game (FR-20)**

```gherkin
    Given a game has just been won or lost
    Then I see whether I won or lost, the score and a way to start a new game
    When I start the new game
    Then it starts without asking for confirmation and adds no loss
```

**AC-33: iPhone screen (FR-24)**

```gherkin
    Given a current iPhone held upright, with the app opened from the Home Screen
    When a game with 5 monsters on the weapon is showing
    Then everything in AC-31 is visible without scrolling or zooming, and every card can be
      played by touch
```

**AC-34: Computer screen (FR-24)**

```gherkin
    Given a 1280 by 720 window in Chrome, and then in Edge
    When a game is showing
    Then everything in AC-31 is visible without scrolling and I can play with the mouse
```

**AC-35: Dungeon look and credit (FR-24)**

```gherkin
    When I look through the app
    Then it has a dark background, every card shows its value, suit and whether it is a
      monster, weapon or potion, all art was made for this app, and Zach Gage and Kurt Bieg
      are credited
```

**AC-36: Where avoided cards go (FR-5)**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    When I avoid the room
    Then those 4 cards are the bottom 4 of the deck, in random order, and the other 36 keep
      their order
```

**AC-40: Tap twice to play (FR-26)**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣
    When I tap 3♠ once
    Then 3♠ is selected and nothing has been played
    When I tap 5♦
    Then 5♦ is selected instead and nothing has been played
    When I tap 5♦ again
    Then 5♦ is equipped
```

**AC-41: Bare-hands switch (FR-13)**

```gherkin
    Given 10♦ is equipped and has slain nothing, and the room has 6♣, 7♠ and 2♥
    When I switch to bare hands and play 2♥
    Then the switch is still on
    When I play 6♣
    Then health is 14, 6♣ is not on the weapon and the switch is off
    When I play 7♠
    Then health is still 14 and 7♠ is on the weapon
```

---

### User Story 2 - Play offline from the Home Screen (Priority: P2)

I open the app from my iPhone Home Screen, or on my computer, with no connection.

**Why this priority**: Playing anywhere is the reason for building it.

**Independent Test**: Load it once, turn on airplane mode and open it again.

**Acceptance Criteria**:

**AC-29: Open with no connection**

```gherkin
    Given the app was loaded once and added to the iPhone Home Screen
    When I turn on airplane mode and open it
    Then it opens and I can play a full game
```

**AC-39: An update keeps my data**

```gherkin
    Given a game in progress and at least one finished game
    When a new version of the app is published and I open it with a connection
    Then the new version runs and my game and record are unchanged
```

---

### User Story 3 - Resume an unfinished game (Priority: P3)

I close the app part-way and carry on later from the same position.

**Why this priority**: Phones close apps often; a lost game is frustrating.

**Independent Test**: Leave a game part-way, close the app and reopen it.

**Acceptance Criteria**:

**AC-22: Resume exactly**

```gherkin
    Given a game with health 11, 7♦ equipped with 5♣ on it, a potion already played in this
      room and one card of the room played
    When I close the app and open it again
    Then the room, deck order, health, weapon, monsters on it, potion limit and whether I can
      avoid are all as I left them
```

**AC-28: A finished game counts once**

```gherkin
    Given a game has just ended
    When I close the app and open it again
    Then it cannot be resumed and it is counted once
```

**AC-37: Damaged saved game**

```gherkin
    Given the saved game cannot be read
    When I open the app
    Then I see a message, the saved game is discarded and my record is unchanged
```

---

### User Story 4 - Keep my record (Priority: P4)

I see my best score, games, wins, losses and streaks.

**Why this priority**: It shows whether I am improving, and matters only once games can be played.

**Independent Test**: Finish and abandon games in a known order and compare the totals.

**Acceptance Criteria**:

**AC-23: Abandon a game**

```gherkin
    Given a game is in progress
    When I start a new game and confirm
    Then games and losses go up by 1, the current streak is 0 and best score is unchanged
```

**AC-24: Cancel abandoning**

```gherkin
    Given a game is in progress
    When I start a new game and cancel
    Then my game and record are unchanged
```

**AC-25: No games yet**

```gherkin
    When I open the record on a new install
    Then games, wins, losses and both streaks are 0 and there is no best score
```

**AC-26: Streaks**

```gherkin
    Given a new install
    When I win, win, lose and then win
    Then games is 4, wins 3, losses 1, current streak 1 and longest streak 2
```

**AC-27: Best score includes lost games**

```gherkin
    Given my only finished game scored -23
    Then best score is -23
    When I then win with a score of 4
    Then best score is 4
```

**AC-30: Record kept offline**

```gherkin
    Given I finish a game in airplane mode
    When I close and reopen the app
    Then the record includes that game
```

**AC-38: Damaged record**

```gherkin
    Given the record cannot be read
    When I open the app or finish a game
    Then the record is not overwritten unless I agree
```

---

### Edge Cases

- A potion at full health still counts as the room's one potion (FR-014).
- A monster equal to the last one the weapon slew cannot be fought with it (AC-10).
- A weapon fight that costs no health still sets the weapon's limit (AC-09).
- Health reaching zero ends the game at once, even on the third card of a room (AC-18).
- A full room can be on the table with an empty deck; it cannot be avoided (AC-21).

## Requirements *(mandatory)*

### Functional Requirements

Numbers match the PRD. FR-018 (potion bonus) was removed and is not reused.

#### Setup

- **FR-001**: The dungeon is a shuffled 44-card deck: a standard 52-card deck without jokers, red
  jacks, queens and kings, or red aces.
- **FR-002**: Spades and clubs are monsters, diamonds are weapons, hearts are health potions.
  Card values are 2 to 10, jack 11, queen 12, king 13, ace 14.
- **FR-003**: A game starts with 20 health and no weapon. Health never goes above 20.

#### Rooms

- **FR-004**: A room is four face-up cards.
- **FR-005**: The player may avoid a room before playing any of its cards. Its four cards go to the
  bottom of the deck in random order, and a new room is dealt. A room cannot be avoided when the
  deck is empty.
- **FR-006**: Two rooms in a row cannot be avoided.
- **FR-007**: In a room that is faced, the player plays three of the four cards, one at a time, in
  any order. The fourth card stays and three new cards complete the next room.
- **FR-008**: When a room is finished and the card left over plus the deck cannot make a full room
  of four, the game ends. Those cards are not played.
- **FR-026**: A card is played by tapping it twice: the first tap selects it, a second tap on
  the same card plays it, and tapping another card selects that one instead.

#### Cards

- **FR-009**: Fighting a monster bare-handed costs health equal to its value. The monster is discarded.
- **FR-010**: Playing a weapon equips it. This is compulsory, and the old weapon and the monsters on
  it are discarded.
- **FR-011**: Fighting with a weapon costs health equal to the monster's value minus the weapon's
  value, never less than zero. The monster goes on the weapon.
- **FR-012**: After a weapon has slain a monster, it can only be used on monsters of strictly lower
  value than the last one it slew.
- **FR-013**: For each monster, a usable weapon is used unless the player has switched to bare
  hands. The switch goes back to the weapon after the next monster fought.
- **FR-014**: The first potion played in a room adds its value to health, up to 20. Any further
  potion played in the same room is discarded with no effect.

#### End and score

- **FR-015**: The game is lost as soon as health reaches zero.
- **FR-016**: A lost game scores minus the total value of all monsters not yet played, in the room
  and in the deck. The monster that killed the player is not counted.
- **FR-017**: A game is won when it ends under FR-8 with health above zero. The score is the
  remaining health.

#### Screen, saving and stats

- **FR-019**: During a game the player can see health, the room, the equipped weapon, the monsters
  it has slain, how many cards are left in the deck, and whether the room can be avoided.
- **FR-020**: At the end of a game the app shows the result and score and offers a new game.
- **FR-021**: A game in progress is kept after the app is closed and can be resumed exactly as left.
- **FR-022**: The app keeps best score, games played, wins, losses, current win streak and longest
  win streak, and shows them on request.
- **FR-023**: Starting a new game while one is in progress asks for confirmation. The abandoned
  game counts as a loss and does not affect the best score.
- **FR-024**: The app has an original dark dungeon look and is readable on an iPhone screen and a
  computer screen.
- **FR-025**: After the first load, everything works with no internet connection, including from
  the iPhone Home Screen.

### Key Entities

- **Card**: a suit and a value; its suit makes it a monster, weapon or potion.
- **Saved game**: the one game in progress, as defined in `app/data/SCHEMA.md`.
- **Record**: wins, losses, streaks and best score, as defined in `app/data/SCHEMA.md`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 41 acceptance criteria pass.
- **SC-002**: A whole game can be played from deal to score without consulting the rules video to
  work out what happened to health, the weapon or the score.
- **SC-003**: With no connection, the app opens and a whole game can be played.
- **SC-004**: Across 10 closes and reopens during a game, nothing changes.

## Out of Scope

- **Potion bonus.** The video adds a final potion's value to a 20-health win; this app doesn't.
- **Undo.** Every move is final.
- **Resetting the record.**
- **Seeing the cards never reached after a game ends.** Only the result and score.
- **In-app rules screen.** The video is the reference.
- **List of past runs.** Only the totals in FR-22.
- **Rule toggles and variants.**
- **Choosing the order of avoided cards.**
- **Accounts, syncing between devices, leaderboards.** iPhone and computer keep separate records.
- **App Store release.**
- **Sound and music.**

## Assumptions

- One player per device; iPhone and computer keep separate records.
- The iPhone is held upright; landscape is not designed for or tested.
- The app is in English.
- A current iPhone, Chrome and Edge means the versions up to date when a build is tested.
- The app has been opened once with a connection before offline use.
- A way to open the record and to start a new game is available during play.
- The bare-hands switch is kept when the app is closed and reopened.
- Avoiding a room takes one tap on its button.
- The video is the source of the rules; where it and the PRD differ, the PRD wins.
