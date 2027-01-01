# PRD: Card games (the app is still named Scoundrel; new name not yet decided)

This document says **what** is being built and **why**, not how.

## Problem Statement

Scoundrel is a solo card game played with a standard deck. Playing it on paper needs a deck with
cards removed, table space, and hand-tracking of health, weapon limits and score. I want to play
it anywhere on my iPhone or computer, with no internet connection, and have the rules and score
tracked for me.

The same is true of other one-player card games. The app becomes a collection of them, starting
with Scoundrel and adding Klondike solitaire, FreeCell, Spider, Golf, TriPeaks and Pyramid.

## Goals

- A full game can be played from deal to score, with every rule applied by the app.
- It works with no internet connection once it has been loaded the first time.
- It opens from the iPhone Home Screen like an app.
- A game left part-way can be picked up later.
- My record (best score, wins and losses, streaks) is kept.

- It holds several one-player card games, all working offline.

## Constraints

- Runs in Safari on a current iPhone (added to the Home Screen) and in Chrome on a
  Windows computer.
- Offline after the first load.
- Published free on GitHub Pages. The site and the repository are public.
- No accounts and no server storing my data. Saved games and stats stay on the device.
- Art is made for this app, supplied by the owner, or used under a licence that allows it.
- Solo project: I build it and I test it.

## Target Users / Personas

- **Me**: knows the game, plays short runs on an iPhone or at a computer, often offline.

## Decision Structure

I decide what gets built and I approve the result. Rules follow the Rulies video (see Source).

## User Stories

- As a player, I want to play a full game with the rules enforced, so that I don't have to track them.
- As a player, I want to play offline from my Home Screen, so that I can play anywhere.
- As a player, I want my unfinished game saved, so that closing the app doesn't lose it.
- As a player, I want to see my best score, record and streaks, so that I can tell if I'm improving.

- As a player, I want to choose from several card games, so that one app covers them all.
- As a player, I want to undo a move in the new games, so that a slip doesn't end them.

## Functional Requirements

Where a requirement below says "the app" about health, rooms, records or saving, it means
Scoundrel unless it says otherwise.

### Setup

- **FR-1** The dungeon is a shuffled 44-card deck: a standard 52-card deck without jokers, red
  jacks, queens and kings, or red aces.
- **FR-2** Spades and clubs are monsters, diamonds are weapons, hearts are health potions.
  Card values are 2 to 10, jack 11, queen 12, king 13, ace 14.
- **FR-3** A game starts with 20 health and no weapon. Health never goes above 20.

### Rooms

- **FR-4** A room is four face-up cards.
- **FR-5** The player may avoid a room before playing any of its cards. Its four cards go to the
  bottom of the deck in random order, and a new room is dealt. A room cannot be avoided when the
  deck is empty.
- **FR-6** Two rooms in a row cannot be avoided.
- **FR-7** In a room that is faced, the player plays three of the four cards, one at a time, in
  any order. The fourth card stays and three new cards complete the next room.
- **FR-8** When a room is finished and the card left over plus the deck cannot make a full room
  of four, the game ends. Those cards are not played.

- **FR-26** A card is played by tapping it once. Taps are ignored for a moment after a
  play or a deal. Cards keep their places in the room: a played card leaves an empty space until
  new cards are dealt.

### Cards

- **FR-9** Fighting a monster bare-handed costs health equal to its value. The monster is discarded.
- **FR-10** Playing a weapon equips it. This is compulsory, and the old weapon and the monsters on
  it are discarded.
- **FR-11** Fighting with a weapon costs health equal to the monster's value minus the weapon's
  value, never less than zero. The monster goes on the weapon.
- **FR-12** After a weapon has slain a monster, it can only be used on monsters of strictly lower
  value than the last one it slew.
- **FR-13** For each monster, a usable weapon is used unless the player has switched to bare
  hands. The switch works only while a weapon is equipped. Once on, it stays on until the next
  monster is fought, then goes back to the weapon.
- **FR-14** The first potion played in a room adds its value to health, up to 20. Any further
  potion played in the same room is discarded with no effect.

### End and score

- **FR-15** The game is lost as soon as health reaches zero.
- **FR-16** A lost game scores minus the total value of all monsters not yet played, in the room
  and in the deck. The monster that killed the player is not counted.
- **FR-17** A game is won when it ends under FR-8 with health above zero. The score is the
  remaining health.

### Screen, saving and stats

- **FR-19** During a game the player can see health, the room, the equipped weapon, the monsters
  it has slain, how many cards are left in the deck, and whether the room can be avoided.
- **FR-20** At the end of a game the app shows the result and score and offers a new game.
- **FR-21** A game in progress is kept after the app is closed and can be resumed exactly as left.
- **FR-22** The app keeps best score, games played, wins, losses, current win streak and longest
  win streak, and shows them on request.
- **FR-23** Starting a new game while one is in progress asks for confirmation. The abandoned
  game counts as a loss and does not affect the best score.
- **FR-24** The app has a dark dungeon look and is readable on an iPhone screen and a
  computer screen. Art is made for the app, supplied by the owner, or used under a licence that
  allows it.
- **FR-25** After the first load, everything works with no internet connection, including from
  the iPhone Home Screen.
- **FR-27** Damaged or unsaved data is never guessed or silently lost. A saved game that cannot be
  read is discarded with a message. A record that cannot be read is replaced only if the player
  agrees; until then games are not counted. If saving fails the app says so and does not remove
  the last good copy. If a finished or abandoned game cannot be saved, the player may try
  again or continue without counting it. A game is counted once, even with the app open in two windows.
- **FR-28** An update to the app keeps the saved game and the record, converting them if their
  format has changed.
- **FR-29** With no unfinished game, the app shows a start screen with a New game button. Nothing
  is dealt until the player asks.
- **FR-31** A potion card that would not heal, because one has been played in this room or
  health is already 20, says "No effect" before it is played.
- **FR-33** There is no About section and the app shows no credits. The start screen shows the
  app version.
- **FR-32** Every card has a picture for its kind and value, looking more powerful the higher the
  value. Spades and clubs share the monster pictures. Cards show no picture names.

### The collection

- **FR-34**: The app holds several card games and lists them. It lists only games that can be
  played.
- **FR-35**: A list of games can be opened from any game. Leaving a game this way keeps it and
  counts nothing. The app reopens on the screen it was closed on.
- **FR-36**: All games share one deck and one shuffle. The shuffle is made from a seed, so the
  same seed gives the same deal. Seeds are not shown.
- **FR-37**: Games other than Scoundrel use classic card faces (rank and suit) and a card back,
  readable with ten cards across a phone. Scoundrel keeps its own art.
- **FR-38**: Games other than Scoundrel can undo moves back to the deal, until the game is
  finished and counted. Scoundrel has no undo.
- **FR-39**: Each game keeps its own record: games, wins, losses, current and longest streak.
  Scoundrel's record is unchanged.

### Games to come

Built one at a time, in this order. Each game's rules, scenarios and choices (for example
Klondike's draw one or three, or Spider's number of suits) are written here before it is built.

1. **Klondike** (solitaire), **FreeCell**, **Spider**: stacks moved between columns; one
   drag-and-drop and move-checking system serves all three.
2. **Golf**, **TriPeaks**: play a card one higher or one lower; different layouts.
3. **Pyramid**: reuses TriPeaks' covered and uncovered cards.

## Out of Scope

- **Potion bonus.** The video adds a final potion's value to a 20-health win; this app doesn't.
- **Undo in Scoundrel.** Every move is final.
- **Multiplayer.** One-player games only, for now.
- **Showing or typing in deal numbers.**
- **Resetting the record.**
- **Seeing the cards never reached after a game ends.** Only the result and score.
- **In-app rules screen.** The video is the reference.
- **List of past runs.** Only the totals in FR-22.
- **Rule toggles and variants in Scoundrel.** For the other games, decided per game.
- **Choosing the order of avoided cards.**
- **Accounts, syncing between devices, leaderboards.** iPhone and computer keep separate records.
- **App Store release.**
- **Sound and music.**

## Open Questions

None open. Decisions are recorded in `open-questions.md`.

## Questions for the Client

I am the client. Answers are in `PRD-client-questions.md`.

## Scenarios

Each scenario gives an exact starting position and the expected result. They become the app's
tests. Cards are written as value and suit: `Q♣`, `5♦`, `7♥`. Unless a scenario says otherwise,
health is 20, no weapon is equipped and no potion has been played in the room.

```gherkin
Feature: Setup

  Scenario: S1 A new game
    When I start a new game
    Then health is 20, no weapon is equipped, the room has 4 cards and the deck has 40

  Scenario: S2 The deck's contents
    When a new dungeon is shuffled
    Then it has 26 monsters, 9 weapons and 9 potions, all different
    And no weapon or potion is higher than 10

Feature: Rooms

  Background:
    Given an untouched room of 3♠ 5♦ 7♥ 9♣ and 40 cards in the deck

  Scenario: S3 Avoid a room
    When I avoid the room
    Then a new room of 4 is dealt, the deck has 40 cards and avoiding is not allowed

  Scenario: S4 Face a room
    When I play 3♠, 5♦ and 7♥
    Then 9♣ stays, 3 new cards join it, the deck has 37 and avoiding is allowed

  Scenario: S5 No avoiding once started
    When I play 3♠
    Then avoiding is not allowed

  Scenario: S6 Avoiding comes back
    Given I avoided the previous room
    When I play 3 cards of this one
    Then I am allowed to avoid the next room

Feature: Fighting

  Scenario: S7 Bare-handed
    When I fight Q♣ bare-handed
    Then health is 8

  Scenario: S8 With a weaker weapon
    Given 5♦ is equipped and has slain nothing
    When I fight 10♠ with it
    Then health is 15 and 10♠ is on the weapon

  Scenario: S9 With a stronger weapon
    Given 10♦ is equipped and has slain nothing
    When I fight 6♣ with it
    Then health stays 20 and 6♣ is on the weapon

  Scenario: S10 The weapon limit is strictly lower
    Given 10♦ is equipped and the last monster it slew was 6♣
    Then I cannot use it on 6♠ or Q♠
    But I can use it on 5♠

  Scenario: S11 Choosing not to use the weapon
    Given 8♦ is equipped and has slain nothing
    When I fight 2♠ bare-handed
    Then health is 18 and 8♦ can still be used on any monster

  Scenario: S12 A new weapon replaces the old one
    Given 10♦ is equipped with 6♣ on it
    When I play 3♦
    Then 3♦ is equipped with no monsters on it, and 10♦ and 6♣ are gone

Feature: Potions

  Scenario: S13 Healing
    Given health is 10
    When I play 7♥
    Then health is 17

  Scenario: S14 Healing stops at 20
    Given health is 15
    When I play 9♥
    Then health is 20

  Scenario: S15 Second potion in a room
    Given health is 5
    When I play 4♥ and then 9♥ in the same room
    Then health is 9 and both potions are gone

  Scenario: S16 A potion carried to the next room
    Given health is 10, a potion has been played in this room and 9♥ is the card left over
    When the next room is dealt and I play 9♥
    Then health is 19

Feature: Ending and score

  Scenario: S17 Killed
    Given health is 5, K♠ and 9♣ are in the room, and the only other monster not yet played
      is A♠ in the deck
    When I fight K♠ bare-handed
    Then the game is lost with a score of -23

  Scenario: S18 Exactly zero is death
    Given health is 8
    When I fight 8♣ bare-handed
    Then the game is lost

  Scenario: S19 Killed by the last monster
    Given health is 3 and 4♠ is the only monster not yet played
    When I fight 4♠ bare-handed
    Then the game is lost with a score of 0

  Scenario: S20 Too few cards for another room
    Given health is 14, the deck has 2 cards, I have played 2 cards of this room, and 3♥ and
      K♠ are left in it
    When I play 3♥
    Then the game is won with a score of 17 and K♠ and the deck cards are never played

  Scenario: S21 Just enough cards for one more room
    Given the deck has 3 cards, I have played 2 cards of this room, and 5♦ and 6♠ are left
    When I play 5♦
    Then the game continues with a room of 6♠ and 3 new cards, the deck has 0 cards and
      avoiding is not allowed

Feature: Saving

  Scenario: S22 Resume exactly
    Given a game with health 11, 7♦ equipped with 5♣ on it, the bare-hands switch on, a potion
      already played in this room and one card of the room played
    When I close the app and open it again
    Then the room and each card's place, deck order, health, weapon, monsters on it, switch,
      potion limit and whether I can avoid are all as I left them
    Given an untouched room straight after an avoided one
    When I close the app and open it again
    Then I still cannot avoid it

  Scenario: S23 Abandon a game
    Given a game is in progress
    When I start a new game and confirm
    Then games and losses go up by 1, the current streak is 0 and best score is unchanged

  Scenario: S24 Cancel abandoning
    Given a game is in progress
    When I start a new game and cancel
    Then my game and record are unchanged

Feature: Record

  Scenario: S25 No games yet
    When I open the record on a new install
    Then games, wins, losses and both streaks are 0 and there is no best score

  Scenario: S26 Streaks
    Given a new install
    When I win, win, lose and then win
    Then games is 4, wins 3, losses 1, current streak 1 and longest streak 2

  Scenario: S27 Best score includes lost games
    Given my only finished game scored -23
    Then best score is -23
    When I then win with a score of 4
    Then best score is 4

  Scenario: S28 A finished game counts once
    Given a game has just ended
    When I close the app and open it again
    Then it cannot be resumed and it is counted once

Feature: Offline

  Scenario: S29 Open with no connection
    Given the app was loaded once, added to the iPhone Home Screen and opened from there once
      while online
    When I turn on airplane mode and open it
    Then it opens and I can play a full game
    Given the app was opened once in Chrome on the computer
    When there is no connection and I open it again
    Then it opens and I can play a full game

  Scenario: S30 Record kept offline
    Given I finish a game in airplane mode
    When I close and reopen the app
    Then the record includes that game

Feature: Changes after the first hand check

  Scenario: S47 A potion that will not heal says so
    Given health is 5 and an untouched room of 4♥ 9♥ 3♠ 5♦
    Then neither potion says "No effect"
    When I play 4♥
    Then 9♥ says "No effect"
    Given health is 20 and no potion has been played in the room
    Then every potion in the room says "No effect"

  Scenario: S48 A picture for every card
    Given all 44 cards
    Then each monster, weapon and potion value has its own picture, spades and clubs of a value
      share one, and a higher card looks more powerful than a lower one of its kind
    And no picture has a name written on it

Feature: A collection of games

  Scenario: S50 A list of games
    Given a new install
    When I open the app
    Then I see a list of games with Scoundrel in it
    When I choose Scoundrel
    Then I see its start screen and no cards have been dealt

  Scenario: S51 Leaving a game keeps it
    Given a Scoundrel game in progress
    When I go to the list of games and choose Scoundrel again
    Then the game is exactly as I left it and my record is unchanged

  Scenario: S52 Reopening where I was
    Given a Scoundrel game on screen
    When I close the app and open it again
    Then that game is on screen
    Given the list of games on screen
    When I close the app and open it again
    Then the list is on screen

  Scenario: S53 The update keeps Scoundrel
    Given a Scoundrel game in progress and a record saved by version 6
    When the app updates to this build
    Then the game and the record are unchanged

  Scenario: S54 A deal can be recreated
    Given the same deck and the same seed
    When it is shuffled twice
    Then the two orders are identical, and stay identical in later versions
    And no seed or deal number is shown to the player

  Scenario: S55 One deck for every game
    When a game asks for a full deck
    Then it gets 52 different cards
    And Scoundrel still gets 26 monsters, 9 weapons and 9 potions

  Scenario: S56 Classic card faces
    Given a page area 375 wide
    When all 52 card faces are shown ten to a row, with a face-down card
    Then every card's rank and suit can be read, hearts and diamonds look different in colour
      from spades and clubs, and a face-down card shows neither

  Scenario: S57 Undo
    Given a game with undo, three moves after the deal
    When I undo three times
    Then it is exactly as dealt and there is nothing more to undo
    Given a finished game that has been counted
    Then it cannot be undone

  Scenario: S58 Each game has its own record
    Given records for two games
    When a game of one is won
    Then only that game's record changes

  Scenario: S59 Scoundrel has no undo
    Given a Scoundrel game with cards played
    Then there is no way to take a move back
```

### Can the saved data answer each scenario?

There is no client data. The table shows which saved information each group needs; see
`app/data/SCHEMA.md`.

| Scenarios | Answered? | By |
|---|---|---|
| S1 to S6, S20, S21 | Yes | Saved game: `deck`, `room`, `avoidedLast` |
| S7 to S12 | Yes | Saved game: `health`, `weapon`, `slain` |
| S13 to S16 | Yes | Saved game: `health`, `potionUsed` |
| S17 to S19 | Yes | Saved game: `deck`, `room`, `health` |
| S22 to S24, S28 | Yes | Saved game and record |
| S25 to S27, S30 | Yes | Record |
| S29 | Not a data question | Tested on the iPhone |
| S50 to S52 | Yes | Which screen was last open (new; see `app/data/SCHEMA.md` when built) |
| S53 | Yes | Saved game and record, unchanged |
| S54, S55, S57, S59 | Not a data question until a second game saves | Automated tests |
| S56 | Not a data question | Looked at on a test page |
| S58 | Yes | One record per game |

## Source

- Rules: Rulies, "How to Play Scoundrel", https://www.youtube.com/watch?v=Gt2tYzM93h4
  (August 2025), read from the video's transcript.
- One deliberate change from the video: it gives a potion bonus at 20 health. This app has none
  (FR-17).
- Scoundrel was designed by Zach Gage and Kurt Bieg.

## Change Log

| Date | Change | Why |
|---|---|---|
| 2026-12-29 | First draft | Phase 1 |
| 2026-12-29 | Removed FR-18 (potion bonus); its number is not reused | My decision: a won game scores just the remaining health |
| 2026-12-29 | Approved. Settled abandoned games, when a room can't be avoided, and supported browsers | Accepted the assumed answers |
| 2026-12-29 | Added scenarios S1 to S30 | Phase 3 |
| 2026-12-30 | Approved scenarios. Best score includes lost games; any dealt game counts if abandoned; an unreadable save is discarded | Accepted the assumed answers |
| 2026-12-30 | Changed FR-8, FR-17, S20 and S21: cards that cannot make a full room are not played and the game is won | My decision, as in the video |
| 2026-12-30 | Changed FR-13 (bare-hands switch), added FR-26 (tap twice to play), no record reset or end-of-game card list | Answers during clarify |
| 2026-12-31 | Added FR-27 to FR-30; FR-13 and FR-26 say how the switch and card places behave | Cross-check by a second model |
| 2026-12-31 | One tap plays a card (FR-26); removed the cost preview (FR-30); added FR-31 ("No effect" on potions) and FR-32 (a picture for every monster and weapon); art may be licensed with credit (FR-24); S47, S48 | My hand check of Build 1 |
| 2027-01-01 | Added FR-33: the About section is removed; credits and version move to a small line on the start screen | Owner asked after using the app; the art licence still needs the credit |
| 2027-01-01 | New card art from the owner (FR-32); all credits removed (FR-24, FR-33) | Owner asked; no licensed art is left |
| 2026-12-31 | Dropped Edge; the computer browser is Chrome | I don't use Edge |
| 2027-01-01 | The app becomes a collection of one-player card games (FR-34 to FR-39, S50 to S59); undo for the new games only; classic faces for them; seeds hidden | Owner's decision |
