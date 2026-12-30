# PRD: Scoundrel

This document says **what** is being built and **why**, not how.

## Problem Statement

Scoundrel is a solo card game played with a standard deck. Playing it on paper needs a deck with
cards removed, table space, and hand-tracking of health, weapon limits and score. I want to play
it anywhere on my iPhone or computer, with no internet connection, and have the rules and score
tracked for me.

## Goals

- A full game can be played from deal to score, with every rule applied by the app.
- It works with no internet connection once it has been loaded the first time.
- It opens from the iPhone Home Screen like an app.
- A game left part-way can be picked up later.
- My record (best score, wins and losses, streaks) is kept.

## Constraints

- Runs in Safari on a current iPhone (added to the Home Screen) and in Chrome and Edge on a
  Windows computer.
- Offline after the first load.
- Published free on GitHub Pages. The site and the repository are public.
- No accounts and no server storing my data. Saved games and stats stay on the device.
- All art is original to this app.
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

## Functional Requirements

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
- **FR-8** When the deck can no longer fill a room of four, the player plays every remaining
  card. This final short room cannot be avoided.

### Cards

- **FR-9** Fighting a monster bare-handed costs health equal to its value. The monster is discarded.
- **FR-10** Playing a weapon equips it. This is compulsory, and the old weapon and the monsters on
  it are discarded.
- **FR-11** Fighting with a weapon costs health equal to the monster's value minus the weapon's
  value, never less than zero. The monster goes on the weapon.
- **FR-12** After a weapon has slain a monster, it can only be used on monsters of strictly lower
  value than the last one it slew.
- **FR-13** For each monster, the player may choose to fight bare-handed even if the weapon can
  be used.
- **FR-14** The first potion played in a room adds its value to health, up to 20. Any further
  potion played in the same room is discarded with no effect.

### End and score

- **FR-15** The game is lost as soon as health reaches zero.
- **FR-16** A lost game scores minus the total value of all monsters not yet played, in the room
  and in the deck. The monster that killed the player is not counted.
- **FR-17** A game is won when every card has been dealt and played with health above zero. The
  score is the remaining health.

### Screen, saving and stats

- **FR-19** During a game the player can see health, the room, the equipped weapon, the monsters
  it has slain, how many cards are left in the deck, and whether the room can be avoided.
- **FR-20** At the end of a game the app shows the result and score and offers a new game.
- **FR-21** A game in progress is kept after the app is closed and can be resumed exactly as left.
- **FR-22** The app keeps best score, games played, wins, losses, current win streak and longest
  win streak, and shows them on request.
- **FR-23** Starting a new game while one is in progress asks for confirmation. The abandoned
  game counts as a loss and does not affect the best score.
- **FR-24** The app has an original dark dungeon look and is readable on an iPhone screen and a
  computer screen.
- **FR-25** After the first load, everything works with no internet connection, including from
  the iPhone Home Screen.

## Out of Scope

- **Potion bonus.** The video adds a final potion's value to a 20-health win; this app doesn't.
- **Undo.** Every move is final.
- **In-app rules screen.** The video is the reference.
- **List of past runs.** Only the totals in FR-22.
- **Rule toggles and variants.**
- **Choosing the order of avoided cards.**
- **Accounts, syncing between devices, leaderboards.** iPhone and computer keep separate records.
- **App Store release.**
- **Sound and music.**

## Open Questions

None open. Decisions are recorded in `open-questions.md`.

## Questions for the Client

I am the client. Answers are in `PRD-client-questions.md`.

## Scenarios

*TBD: written in Phase 3.*

## Source

- Rules: Rulies, "How to Play Scoundrel", https://www.youtube.com/watch?v=Gt2tYzM93h4
  (August 2025), read from the video's transcript.
- Two deliberate changes from the video:
  - It tosses the leftover cards once a full room can't be laid out. This app has the player play
    them all (FR-8).
  - It gives a potion bonus at 20 health. This app has none (FR-17).
- Scoundrel was designed by Zach Gage and Kurt Bieg.

## Change Log

| Date | Change | Why |
|---|---|---|
| 2026-12-29 | First draft | Phase 1 |
| 2026-12-29 | Removed FR-18 (potion bonus); its number is not reused | My decision: a won game scores just the remaining health |
| 2026-12-29 | Approved. Settled abandoned games, when a room can't be avoided, and supported browsers | Accepted the assumed answers |
