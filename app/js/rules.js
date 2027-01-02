// The rules of Scoundrel. No screen, storage or clock. Each function returns a new game.
// A card is its suit letter then its value: "S12" is the queen of spades.
import * as cards from './deck.js';

export const START_HEALTH = 20;

export const { value } = cards;

export function kind(card) {
  if (card[0] === 'D') return 'weapon';
  if (card[0] === 'H') return 'potion';
  return 'monster';
}

/** Scoundrel's 44 cards: the full deck without red face cards or red aces (FR-1, FR-2). */
export const fullDeck = () => cards.fullDeck()
  .filter((card) => 'SC'.includes(card[0]) || value(card) <= 10);

const copy = (game) => ({
  ...game, deck: [...game.deck], room: [...game.room], slain: [...game.slain],
});

export function newGame(random, id) {
  const deck = cards.deal(fullDeck(), cards.newSeed(random));
  const room = deck.splice(0, 4);
  return {
    version: 1, id, moves: 0, deck, room, avoidedLast: false, health: START_HEALTH,
    weapon: null, slain: [], bareHands: false, potionUsed: false,
  };
}

/** An untouched room, not straight after an avoided one, with cards left in the deck. */
export function canAvoid(game) {
  return game.room.every(Boolean) && !game.avoidedLast && game.deck.length > 0;
}

export function avoid(game, random) {
  if (!canAvoid(game)) throw new Error('This room cannot be avoided.');
  const next = copy(game);
  next.deck.push(...cards.shuffle(next.room, random));
  next.room = next.deck.splice(0, 4);
  next.avoidedLast = true;
  next.potionUsed = false;
  return next;
}

export function weaponUsable(game, monster) {
  if (!game.weapon) return false;
  const last = game.slain[game.slain.length - 1];
  return !last || value(monster) < value(last);
}

/** What fighting this monster now would do. */
export function preview(game, monster) {
  if (!game.bareHands && weaponUsable(game, monster)) {
    return { uses: 'weapon', cost: Math.max(0, value(monster) - value(game.weapon)) };
  }
  return { uses: 'bare', cost: value(monster) };
}

export function setBareHands(game, on) {
  if (on && !game.weapon) throw new Error('There is no weapon to put aside.');
  return { ...copy(game), bareHands: on };
}

/** Whether a potion played now would add health. */
export const potionHeals = (game) => !game.potionUsed && game.health < START_HEALTH;

export function play(game, card) {
  const place = game.room.indexOf(card);
  if (!card || place < 0) throw new Error('That card is not in the room.');
  if (game.health <= 0) throw new Error('The game is over.');

  const next = copy(game);
  next.room[place] = null;

  if (kind(card) === 'monster') {
    const { uses, cost } = preview(game, card);
    next.health = Math.max(0, next.health - cost);
    if (uses === 'weapon') next.slain.push(card);
    next.bareHands = false;
  } else if (kind(card) === 'weapon') {
    next.weapon = card;
    next.slain = [];
  } else {
    if (!next.potionUsed) next.health = Math.min(START_HEALTH, next.health + value(card));
    next.potionUsed = true;
  }

  return endTurn(next);
}

function endTurn(game) {
  if (game.health <= 0) {
    const unplayed = [...game.room.filter(Boolean), ...game.deck];
    const total = unplayed
      .filter((c) => kind(c) === 'monster')
      .reduce((sum, c) => sum + value(c), 0);
    return { game, outcome: 'lost', score: total === 0 ? 0 : -total };
  }

  const left = game.room.filter(Boolean).length;
  if (left > 1) return { game, outcome: null, score: null };

  // Three cards of the room are played.
  if (left + game.deck.length < 4) return { game, outcome: 'won', score: game.health };

  game.room = game.room.map((c) => c ?? game.deck.shift());
  game.potionUsed = false;
  game.avoidedLast = false;
  return { game, outcome: null, score: null };
}
