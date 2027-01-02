// The deck every game deals from. A card is its suit letter then its value: "S12" is the
// queen of spades. Values run from 2 to 14; each game decides what the ace (14) counts as.

export const value = (card) => Number(card.slice(1));

/** All 52 cards: spades, clubs, diamonds, hearts. */
export function fullDeck() {
  const cards = [];
  for (const suit of 'SCDH') {
    for (let v = 2; v <= 14; v++) cards.push(suit + v);
  }
  return cards;
}

/** Numbers from 0 up to 1 that depend only on the seed (mulberry32). Changing this changes
    every deal, so saved games would no longer replay: don't. */
export function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}

/** A new shuffled copy (Fisher-Yates). */
export function shuffle(cards, random) {
  const out = [...cards];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A seed for a new deal, from a source of numbers from 0 up to 1. */
export const newSeed = (random) => Math.floor(random() * 2 ** 32);

/** The same cards and seed always give the same order. */
export const deal = (cards, seed) => shuffle(cards, seededRandom(seed));
