// Classic card faces and the card back, for every game but Scoundrel. Drawn with text and CSS,
// so they stay sharp at any size and need no pictures.
import { value } from './deck.js';

const RANKS = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
// The trailing U+FE0E keeps iPhones from drawing suits as emoji.
const SUITS = { S: '\u2660\uFE0E', C: '\u2663\uFE0E', D: '\u2666\uFE0E', H: '\u2665\uFE0E' };
const SUIT_NAMES = { S: 'spades', C: 'clubs', D: 'diamonds', H: 'hearts' };

export const rank = (card) => RANKS[value(card)] ?? String(value(card));
export const suit = (card) => SUITS[card[0]];
export const spoken = (card) => `${rank(card)} of ${SUIT_NAMES[card[0]]}`;

/** One card as HTML. It fills the width it is given. A face-down card says nothing about itself. */
export function cardFace(card, { faceDown = false } = {}) {
  if (faceDown) return '<div class="playing back" role="img" aria-label="face-down card"></div>';
  const colour = 'DH'.includes(card[0]) ? 'red' : 'black';
  return `<div class="playing ${colour}" role="img" aria-label="${spoken(card)}" data-face="${card}">
    <span class="index">${rank(card)}<i>${suit(card)}</i></span>
    <span class="pip">${suit(card)}</span>
  </div>`;
}
