// The starting position of each acceptance criterion. Cards: suit letter then value.
const ALL = [];
for (const suit of 'SCDH') {
  for (let v = 2; v <= (suit === 'S' || suit === 'C' ? 14 : 10); v++) ALL.push(suit + v);
}

/**
 * Builds a full game. `room` lists the cards that matter; unused weapons and potions fill the
 * other places, so no card appears twice. `played` is how many places are already empty.
 * `deckTop` lists cards that must be in the deck; `deckSize` limits it.
 */
function build(spec) {
  const {
    room = [], played = 0, deckTop = [], deckSize, deckHasNoMonsters = false,
    health = 20, weapon = null, slain = [], potionUsed = false, avoidedLast = false,
    bareHands = false,
  } = spec;
  const used = new Set([...room, ...deckTop, ...slain, weapon].filter(Boolean));
  const spare = ALL.filter((c) => !used.has(c));
  const filler = spare.filter((c) => c[0] === 'D' || c[0] === 'H');
  const cards = [...room];
  while (cards.length < 4 - played) cards.push(filler.pop());
  let deck = [...deckTop, ...spare.filter((c) => !cards.includes(c))];
  if (deckHasNoMonsters) {
    deck = deck.filter((c) => deckTop.includes(c) || c[0] === 'D' || c[0] === 'H');
  }
  if (deckSize !== undefined) deck = deck.slice(0, deckSize);
  while (cards.length < 4) cards.push(null);
  return {
    version: 1, id: '', moves: 0, deck, room: cards, avoidedLast, health, weapon,
    slain: [...slain], bareHands, potionUsed,
  };
}

const opening = { room: ['S3', 'D5', 'H7', 'C9'] };
const resume = {
  health: 11, weapon: 'D7', slain: ['C5'], bareHands: true, potionUsed: true, played: 1,
  room: ['S9', 'H6', 'D2'],
};

const SPECS = {
  3: opening,
  4: opening,
  5: opening,
  6: { ...opening, avoidedLast: true },
  7: { room: ['C12'] },
  8: { weapon: 'D5', room: ['S10'] },
  9: { weapon: 'D10', room: ['C6'] },
  10: { weapon: 'D10', slain: ['C6'], room: ['S6', 'S12', 'S5'] },
  11: { weapon: 'D8', room: ['S2'] },
  12: { weapon: 'D10', slain: ['C6'], room: ['D3'] },
  13: { health: 10, room: ['H7'] },
  14: { health: 15, room: ['H9'] },
  15: { health: 5, room: ['H4', 'H9'] },
  // Play 4♦ (changes no health) to deal the next room with 9♥ carried over.
  16: { health: 10, potionUsed: true, played: 2, room: ['H9', 'D4'] },
  17: { health: 5, room: ['S13', 'C9'], deckTop: ['S14'], deckHasNoMonsters: true },
  18: { health: 8, room: ['C8'] },
  19: { health: 3, room: ['S4'], deckHasNoMonsters: true },
  20: { health: 14, played: 2, room: ['H3', 'S13'], deckSize: 2 },
  21: { played: 2, room: ['D5', 'S6'], deckSize: 3 },
  22: resume,
  '22b': { ...opening, avoidedLast: true },
  // Play 3♦ to win with a score of 4.
  27: { health: 4, played: 2, room: ['D3', 'S13'], deckSize: 2 },
  31: resume,
  32: { health: 14, played: 2, room: ['H3', 'S13'], deckSize: 2 },
  33: {
    weapon: 'D10', slain: ['S14', 'C12', 'S9', 'C7', 'S4'], room: ['S3', 'D5', 'H7', 'C13'],
  },
  34: resume,
  36: opening,
  40: opening,
  41: { weapon: 'D10', room: ['C6', 'S7', 'H2', 'D4'] },
  42: { weapon: 'D5', room: ['S10'] },
  44: { room: ['H2', 'H3', 'H4', 'D5'], deckTop: ['S9'], deckSize: 1 },
  47: { health: 5, room: ['H4', 'H9', 'S3', 'D5'] },
};

let loads = 0;

/** A fresh copy of a position, with a new id each time. Returns null if there is none. */
export function position(key) {
  if (!SPECS[key]) return null;
  const game = build(SPECS[key]);
  game.id = `test-${key}-${Date.now()}-${++loads}`;
  return game;
}

export const positionKeys = Object.keys(SPECS);
