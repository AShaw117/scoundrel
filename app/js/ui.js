// Draws the screen from the current view. Holds no state of its own.
import { canAvoid, kind, potionHeals, value } from './rules.js';
import { artFor } from './art.js';
import { VERSION } from './version.js';

const RANKS = { 11: 'J', 12: 'Q', 13: 'K', 14: 'A' };
// The trailing U+FE0E keeps iPhones from drawing suits as emoji.
const SUITS = { S: '♠\uFE0E', C: '♣\uFE0E', D: '♦\uFE0E', H: '♥\uFE0E' };
const SUIT_NAMES = { S: 'spades', C: 'clubs', D: 'diamonds', H: 'hearts' };
const KIND_WORDS = { monster: 'Monster', weapon: 'Weapon', potion: 'Potion' };

const rank = (card) => RANKS[value(card)] ?? String(value(card));
const short = (card) => rank(card) + SUITS[card[0]];
const spoken = (card) => `${rank(card)} of ${SUIT_NAMES[card[0]]}`;

function button(action, label, extra = '') {
  return `<button type="button" data-action="${action}" ${extra}>${label}</button>`;
}

// How strong a card looks: stronger tiers get a brighter frame and picture.
// Weapons stop at 10, so their tiers start lower than the monsters'.
function tier(card) {
  const [high, mid] = kind(card) === 'weapon' ? [9, 6] : [11, 7];
  return value(card) >= high ? 'high' : value(card) >= mid ? 'mid' : 'low';
}

function roomPlace(card, game) {
  if (!card) return '<div class="place" aria-label="empty place"></div>';
  const k = kind(card);
  const wasted = k === 'potion' && !potionHeals(game);
  return `<button type="button" class="card ${k} tier-${tier(card)}${wasted ? ' wasted' : ''}"
    data-action="card" data-card="${card}"
    aria-label="${spoken(card)}, ${k}${wasted ? ', no effect' : ''}">
    <span class="corner">${short(card)}</span>
    ${artFor(card)}
    <span class="kind">${KIND_WORDS[k]}</span>
    ${wasted ? '<span class="note">No effect</span>' : ''}
  </button>`;
}

function weaponArea(game) {
  if (!game.weapon) return '<section class="weapon empty">No weapon</section>';
  const last = game.slain[game.slain.length - 1];
  const limit = last ? `Hits monsters below ${rank(last)}` : 'Hits any monster';
  const slain = game.slain
    .map((c) => `<span class="chip suit-${c[0]}" data-face="${c}" aria-label="${spoken(c)}">${short(c)}</span>`)
    .join('');
  return `<section class="weapon">
    <div class="held" data-face="${game.weapon}" aria-label="weapon ${spoken(game.weapon)}">
      <span>${short(game.weapon)}</span>${artFor(game.weapon)}<small>Weapon</small>
    </div>
    <div class="trophies"><small>Slain monsters</small><div class="slain">${slain}</div><small>${limit}</small></div>
  </section>`;
}

function mainScreen(view) {
  const { game } = view;
  return `
    <header>
      <span class="health">Health <b>${game.health}</b></span>
      <span>Deck <b>${game.deck.length}</b></span>
      <span class="spacer"></span>
      ${button('about', 'About')}
      ${button('new', 'New game')}
    </header>
    <section class="room">${game.room.map((c) => roomPlace(c, game)).join('')}</section>
    ${weaponArea(game)}
    <footer>
      ${button('avoid', 'Avoid room', canAvoid(game) ? '' : 'disabled')}
      ${button('bare', `Bare hands: ${game.bareHands ? 'on' : 'off'}`,
        `aria-pressed="${game.bareHands}" ${game.weapon ? '' : 'disabled'}`)}
    </footer>`;
}

function startScreen() {
  return `<section class="start">
    <h1>Scoundrel</h1>
    <p>A dungeon in a deck of cards.</p>
    ${button('new', 'New game')}
    ${button('about', 'About')}
  </section>`;
}

function overlay(view) {
  const box = (title, body) => `<div class="overlay" role="dialog" aria-modal="true" aria-label="${title}">
    <div class="box"><h2>${title}</h2>${body}</div></div>`;
  if (view.overlay === 'over') {
    const { outcome, score } = view.result;
    return box(outcome === 'won' ? 'You won' : 'You lost',
      `<p class="score">Score <b>${score}</b></p>${button('again', 'New game')}`);
  }
  if (view.overlay === 'confirm') {
    return box('Give up this game?', `${button('confirm', 'Give up')} ${button('cancel', 'Cancel')}`);
  }
  if (view.overlay === 'about') {
    return box('About', `<p>Scoundrel was designed by Zach Gage and Kurt Bieg.</p>
      <p>This is a personal version.</p>
      <p class="credit">Monster and weapon art from game-icons.net by Lorc, Delapouite, Carl Olsen,
        Caro Asercion, Skoll and Cathelineau, recoloured. Licence CC BY 3.0:
        creativecommons.org/licenses/by/3.0</p>
      <p class="credit">Version ${VERSION}</p>${button('close', 'Close')}`);
  }
  return '';
}

export function render(root, view, act) {
  root.className = 'table';
  root.innerHTML = (view.game ? mainScreen(view) : startScreen()) + overlay(view);
  root.onclick = (event) => {
    const target = event.target.closest('[data-action]');
    if (target && !target.disabled) act(target.dataset.action, target.dataset.card);
  };
}
