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

- Q: With no undo, what should it take to play a card? → A: Tap the card twice (replaced 2026-12-31)
- Q: How should you choose between the weapon and bare hands? → A: A switch for bare hands
- Q: After you switch to bare hands, how long should it stay that way? → A: One fight
- Q: When a game ends, should you see the cards you never reached? → A: No, just the result
- Q: Should you be able to reset your record? → A: No reset
- Q: What should open when there is no unfinished game? → A: A start screen
- Q: Should selecting a monster show what will happen? → A: Show the cost (replaced 2026-12-31)
- Q: How should the switch behave with no weapon? → A: Greyed out
- Q: Do remaining cards stay in place after a play? → A: Yes

### Session 2026-12-31 (after the Build 1 hand check)

- Q: How should a card be played? → A: One tap
- Q: With one tap, how should a monster's cost show? → A: Don't show it
- Q: A second potion in a room heals nothing and the screen never said so. What should happen? → A: Keep the rule, say "No effect"
- Q: Where should the monster and weapon art come from? → A: game-icons.net (CC BY 3.0), credited

### Session 2027-01-01 (remove About)

- Q: Where should the credits and version go once About is gone? → A: A small line on the start screen
- Q: Should anything replace the About button in the top bar? → A: Nothing

### Session 2027-01-01 (new art)

- Q: What art should the cards use? → A: The owner's 13 monster, 9 weapon and 9 potion pictures, without their names
- Q: How are 13 monster pictures used for 26 cards? → A: Spades and clubs share them
- Q: What happens to the credits? → A: All removed; the version stays

### Session 2027-01-01 (a collection of games)

- Q: Should Scoundrel get undo? → A: No; the new games only
- Q: What should cards look like in the new games? → A: Classic faces; Scoundrel keeps its art
- Q: What should the app be called? → A: Decide later; it stays "Scoundrel" for now
- Q: Should players see deal numbers? → A: No

## User Scenarios & Testing *(mandatory)*

AC-01 to AC-30 are PRD scenarios S1 to S30 with the same numbers (a scenario's shared starting
position is written into each one). AC-31 to AC-49 are added here; AC-42 was removed on 2026-12-31 and its number is not reused. Cards are written as value and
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

A built position: a real game never has this deck size. It tests the boundary of FR-008.

```gherkin
    Given health is 14, the deck has 2 cards, I have played 2 cards of this room, and 3♥ and
      K♠ are left in it
    When I play 3♥
    Then the game is won with a score of 17 and K♠ and the deck cards are never played
```

**AC-21: Just enough cards for one more room**

A built position: a real game never has this deck size. It tests the boundary of FR-008.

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

"Adds no loss" can only be checked once the record exists (Build 3).

```gherkin
    Given a game has just been won or lost
    Then I see whether I won or lost, the score and a way to start a new game
    When I start the new game
    Then it starts without asking for confirmation and adds no loss
```

**AC-34: Computer screen (FR-24)**

```gherkin
    Given a page area of 1280 by 630 (a 1280 by 720 window less the browser bars) in Chrome
    When a game is showing
    Then everything in AC-31 is visible without scrolling and I can play with the mouse
```

**AC-35: Dungeon look (FR-24)**

```gherkin
    When I look through the app
    Then it has a dark background, every card shows its value, suit and whether it is a
      monster, weapon or potion
```

**AC-36: Where avoided cards go (FR-5)**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck
    When I avoid the room
    Then those 4 cards are the bottom 4 of the deck, in random order, and the other 36 keep
      their order
```

**AC-40: One tap plays (FR-26)**

```gherkin
    Given an untouched room of 3♠ 5♦ 7♥ 9♣
    When I tap 5♦ once
    Then 5♦ is equipped, its place is empty and the other three cards have not moved
    When I tap again within a moment
    Then nothing else is played
```

**AC-41: Bare-hands switch (FR-13)**

```gherkin
    Given no weapon is equipped
    Then the bare-hands switch is greyed out
    Given 10♦ is equipped and has slain nothing, and the room has 6♣, 7♠ and 2♥
    When I switch to bare hands and play 2♥
    Then the switch is still on
    When I play 6♣
    Then health is 14, 6♣ is not on the weapon and the switch is off
    When I play 7♠
    Then health is still 14 and 7♠ is on the weapon
```

**AC-43: Start screen (FR-029)**

```gherkin
    Given there is no unfinished game
    When I open the app
    Then I see a New game button and no cards have been dealt
```

**AC-44: How a real game is won (FR-008)**

```gherkin
    Given health is 20, the deck has 1 card (9♠) and an untouched room is 2♥ 3♥ 4♥ 5♦
    Then avoiding is allowed
    When I play 2♥, 3♥ and 5♦
    Then the game is won with a score of 20 and 4♥ and 9♠ are never played
```

**AC-47: A potion that will not heal says so (FR-031)**

```gherkin
    Given health is 5 and an untouched room of 4♥ 9♥ 3♠ 5♦
    Then neither potion says "No effect"
    When I play 4♥
    Then 9♥ says "No effect"
    Given health is 20 and no potion has been played in the room
    Then every potion in the room says "No effect"
```

**AC-48: A picture for every card (FR-032)**

```gherkin
    Given all 44 cards
    Then each monster, weapon and potion value has its own picture, spades and clubs of a value
      share one, and a higher card looks more powerful than a lower one of its kind
    And no picture has a name written on it
```

---

### User Story 2 - Play offline from the Home Screen (Priority: P2)

I open the app from my iPhone Home Screen, or on my computer, with no connection.

**Why this priority**: Playing anywhere is the reason for building it.

**Independent Test**: Load it once, turn on airplane mode and open it again.

**Acceptance Criteria**:

**AC-29: Open with no connection**

```gherkin
    Given the app was loaded once, added to the iPhone Home Screen and opened from there once
      while online
    When I turn on airplane mode and open it
    Then it opens and I can play a full game
    Given the app was opened once in Chrome on the computer
    When there is no connection and I open it again
    Then it opens and I can play a full game
```

**AC-49: No About section and no credits (FR-033)**

```gherkin
    Given there is no unfinished game
    When I open the app
    Then the start screen shows the version number at the bottom, no credits and no About button
    When I start a game
    Then there is no About button
```

**AC-33: iPhone screen (FR-24)**

```gherkin
    Given a page area of 375 by 730 on the computer
    When a game with 5 monsters on the weapon is showing
    Then everything in AC-31 is visible without scrolling or zooming
    Given a current iPhone held upright, with the app opened from the Home Screen
    When I play a game
    Then everything in AC-31 stays visible without scrolling or zooming, and every card can be
      played by touch
```

---

### User Story 3 - Resume an unfinished game (Priority: P3)

I close the app part-way and carry on later from the same position.

**Why this priority**: Phones close apps often; a lost game is frustrating.

**Independent Test**: Leave a game part-way, close the app and reopen it.

**Acceptance Criteria**:

**AC-22: Resume exactly**

```gherkin
    Given a game with health 11, 7♦ equipped with 5♣ on it, the bare-hands switch on, a potion
      already played in this room and one card of the room played
    When I close the app and open it again
    Then the room and each card's place, deck order, health, weapon, monsters on it, switch,
      potion limit and whether I can avoid are all as I left them
    Given an untouched room straight after an avoided one
    When I close the app and open it again
    Then I still cannot avoid it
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

**AC-39: An update keeps my data**

```gherkin
    Given a game in progress and at least one finished game, and the app fully closed
    When a new version has been published and I open the app with a connection
    Then the new version number shows and my game and record are unchanged
```

**AC-45: Saving fails (FR-027)**

```gherkin
    Given a game is one card from ending and the device refuses to save
    When I play that card
    Then I am told the result was not saved and the last saved game is kept, and I can try again
    When I choose to continue without saving
    Then I can start a new game and that result is not counted
```

**AC-46: Two windows (FR-027)**

```gherkin
    Given the same game is open in two windows
    When I finish it in one and then tap a card in the other
    Then the other shows the current state and the game is counted once
```

---

### User Story 5 - A collection of games (Priority: P5)

I choose a card game from a list, and new games share one deck, card look, undo and record.

**Why this priority**: The six further games are built on it.

**Independent Test**: Open the list, play Scoundrel, leave and return; check the shared pieces on
the test pages.

**Acceptance Criteria**:

**AC-50: A list of games (FR-034)**

```gherkin
    Given a new install
    When I open the app
    Then I see a list of games with Scoundrel in it
    When I choose Scoundrel
    Then I see its start screen and no cards have been dealt
```

**AC-51: Leaving a game keeps it (FR-035)**

```gherkin
    Given a Scoundrel game in progress
    When I go to the list of games and choose Scoundrel again
    Then the game is exactly as I left it and my record is unchanged
```

**AC-52: Reopening where I was (FR-035)**

```gherkin
    Given a Scoundrel game on screen
    When I close the app and open it again
    Then that game is on screen
    Given the list of games on screen
    When I close the app and open it again
    Then the list is on screen
```

**AC-53: The update keeps Scoundrel (FR-028)**

```gherkin
    Given a Scoundrel game in progress and a record saved by version 6
    When the app updates to this build
    Then the game and the record are unchanged
```

**AC-54: A deal can be recreated (FR-036)**

```gherkin
    Given the same deck and the same seed
    When it is shuffled twice
    Then the two orders are identical, and stay identical in later versions
    And no seed or deal number is shown to the player
```

**AC-55: One deck for every game (FR-036)**

```gherkin
    When a game asks for a full deck
    Then it gets 52 different cards
    And Scoundrel still gets 26 monsters, 9 weapons and 9 potions
```

**AC-56: Classic card faces (FR-037)**

```gherkin
    Given a page area 375 wide
    When all 52 card faces are shown ten to a row, with a face-down card
    Then every card's rank and suit can be read, hearts and diamonds look different in colour
      from spades and clubs, and a face-down card shows neither
```

**AC-57: Undo (FR-038)**

```gherkin
    Given a game with undo, three moves after the deal
    When I undo three times
    Then it is exactly as dealt and there is nothing more to undo
    Given a finished game that has been counted
    Then it cannot be undone
```

**AC-58: Each game has its own record (FR-039)**

```gherkin
    Given records for two games
    When a game of one is won
    Then only that game's record changes
```

**AC-59: Scoundrel has no undo (FR-038)**

```gherkin
    Given a Scoundrel game with cards played
    Then there is no way to take a move back
```

---

### Edge Cases

- A potion at full health still counts as the room's one potion (FR-014).
- A monster equal to the last one the weapon slew cannot be fought with it (AC-10).
- A weapon fight that costs no health still sets the weapon's limit (AC-09).
- Health reaching zero ends the game at once, even on the third card of a room (AC-18).
- A full room can be on the table with an empty deck; it cannot be avoided (AC-21). This happens only in built positions.
- In real play every win leaves exactly two cards unplayed (AC-44).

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
- **FR-026**: A card is played by tapping it once. Taps are ignored for a moment after a
  play or a deal. Cards keep their places in the room: a played card leaves an empty space until
  new cards are dealt.

#### Cards

- **FR-009**: Fighting a monster bare-handed costs health equal to its value. The monster is discarded.
- **FR-010**: Playing a weapon equips it. This is compulsory, and the old weapon and the monsters on
  it are discarded.
- **FR-011**: Fighting with a weapon costs health equal to the monster's value minus the weapon's
  value, never less than zero. The monster goes on the weapon.
- **FR-012**: After a weapon has slain a monster, it can only be used on monsters of strictly lower
  value than the last one it slew.
- **FR-013**: For each monster, a usable weapon is used unless the player has switched to bare
  hands. The switch works only while a weapon is equipped. Once on, it stays on until the next
  monster is fought, then goes back to the weapon.
- **FR-014**: The first potion played in a room adds its value to health, up to 20. Any further
  potion played in the same room is discarded with no effect.

#### End and score

- **FR-015**: The game is lost as soon as health reaches zero.
- **FR-016**: A lost game scores minus the total value of all monsters not yet played, in the room
  and in the deck. The monster that killed the player is not counted.
- **FR-017**: A game is won when it ends under FR-008 with health above zero. The score is the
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
- **FR-024**: The app has a dark dungeon look and is readable on an iPhone screen and a
  computer screen. Art is made for the app, supplied by the owner, or used under a licence that
  allows it.
- **FR-025**: After the first load, everything works with no internet connection, including from
  the iPhone Home Screen.
- **FR-027**: Damaged or unsaved data is never guessed or silently lost. A saved game that cannot be
  read is discarded with a message. A record that cannot be read is replaced only if the player
  agrees; until then games are not counted. If saving fails the app says so and does not remove
  the last good copy. If a finished or abandoned game cannot be saved, the player may try
  again or continue without counting it. A game is counted once, even with the app open in two windows.
- **FR-028**: An update to the app keeps the saved game and the record, converting them if their
  format has changed.
- **FR-029**: With no unfinished game, the app shows a start screen with a New game button. Nothing
  is dealt until the player asks.
- **FR-031**: A potion card that would not heal, because one has been played in this room or
  health is already 20, says "No effect" before it is played.
- **FR-033**: There is no About button or pop-up and the app shows no credits. The start screen
  ends with the app version.
- **FR-032**: Every card has a picture for its kind and value, looking more powerful the higher
  the value. Spades and clubs share the monster pictures. Cards show no picture names.

FR-030 (show a monster's cost before playing) was removed on 2026-12-31 and is not reused.

- **FR-034**: The app holds several card games and lists them. It lists only games that can be
  played.
- **FR-035**: A list of games can be opened from any game. Leaving a game this way keeps it and
  counts nothing. The app reopens on the screen it was closed on.
- **FR-036**: All games share one deck and one shuffle. The shuffle is made from a seed, so the
  same seed gives the same deal. Seeds are not shown.
- **FR-037**: Games other than Scoundrel use classic card faces (rank and suit) and a card back,
  readable with ten cards across a phone. Scoundrel keeps its own art.
- **FR-038**: Games other than Scoundrel can undo moves back to the deal, until the game is
  finished and counted. Scoundrel has no undo.
- **FR-039**: Each game keeps its own record: games, wins, losses, current and longest streak.
  Scoundrel's record is unchanged.

### Key Entities

- **Card**: a suit and a value; its suit makes it a monster, weapon or potion.
- **Saved game**: the one game in progress, as defined in `app/data/SCHEMA.md`.
- **Record**: wins, losses, streaks and best score, as defined in `app/data/SCHEMA.md`.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: All 58 acceptance criteria pass.
- **SC-002**: A whole game can be played from deal to score without consulting the rules video to
  work out what happened to health, the weapon or the score.
- **SC-003**: With no connection, the app opens and a whole game can be played.
- **SC-004**: Across 10 closes and reopens during a game, nothing changes.

## Out of Scope

- **Potion bonus.** The video adds a final potion's value to a 20-health win; this app doesn't.
- **Undo in Scoundrel.** Every move is final.
- **Multiplayer.**
- **Showing or typing in deal numbers.**
- **Resetting the record.**
- **Seeing the cards never reached after a game ends.** Only the result and score.
- **In-app rules screen.** The video is the reference.
- **List of past runs.** Only the totals in FR-022.
- **Rule toggles and variants in Scoundrel.**
- **Choosing the order of avoided cards.**
- **Accounts, syncing between devices, leaderboards.** iPhone and computer keep separate records.
- **App Store release.**
- **Sound and music.**

## Assumptions

- One player per device; iPhone and computer keep separate records.
- The iPhone is held upright; landscape is not designed for or tested.
- The app is in English.
- The app opens on the list of games the first time. With no remembered screen but a game under
  way (the update from version 6), it opens that game.
- Undo and the new records are shared pieces checked by tests until Klondike uses them on screen.
- A current iPhone and Chrome means the versions up to date when a build is tested.
- Before offline use the app has been opened once with a connection; on iPhone, from the Home
  Screen.
- A way to open the record and to start a new game is available during play.
- The bare-hands switch is kept when the app is closed and reopened.
- Avoiding a room takes one tap on its button.
- Screen sizes in the criteria are page areas, without browser or phone bars.
- The video is the source of the rules; where it and the PRD differ, the PRD wins.
