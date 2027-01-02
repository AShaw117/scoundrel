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

const gamesButton = (hasMenu) => (hasMenu ? button('menu', 'Games') : '');

function mainScreen(view, hasMenu) {
  const { game } = view;
  return `
    <header>
      <span class="health">Health <b>${game.health}</b></span>
      <span>Deck <b>${game.deck.length}</b></span>
      <span class="spacer"></span>
      ${button('record', 'Record')}
      ${button('new', 'New game')}
    </header>
    ${view.saveFailed ? '<p class="warning" role="alert">Not saved. The last saved game is kept.</p>' : ''}
    <section class="room">${game.room.map((c) => roomPlace(c, game)).join('')}</section>
    ${weaponArea(game)}
    <footer>
      ${gamesButton(hasMenu)}
      ${button('avoid', 'Avoid room', canAvoid(game) ? '' : 'disabled')}
      ${button('bare', `Bare hands: ${game.bareHands ? 'on' : 'off'}`,
        `aria-pressed="${game.bareHands}" ${game.weapon ? '' : 'disabled'}`)}
    </footer>`;
}

function startScreen(hasMenu) {
  return `<section class="start">
    <h1>Scoundrel</h1>
    <p>A dungeon in a deck of cards.</p>
    ${button('new', 'New game')}
    ${button('record', 'Record')}
    ${gamesButton(hasMenu)}
    <p class="credit">Version ${VERSION}</p>
  </section>`;
}

// "none" before any finished game: a missing best score is never shown as 0.
function recordTable({ status, record }) {
  if (status !== 'ok' && status !== 'missing') {
    return '<p>Your record cannot be read, so games are not being counted.</p>';
  }
  const rows = [
    ['Best score', record.bestScore ?? 'none'],
    ['Games', record.wins + record.losses],
    ['Wins', record.wins],
    ['Losses', record.losses],
    ['Current streak', record.currentStreak],
    ['Longest streak', record.longestStreak],
  ];
  return `<dl class="record">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
}

const resultLine = ({ outcome, score }) =>
  `<p class="score">${outcome === 'won' ? 'You won' : 'You lost'}. Score <b>${score}</b></p>`;

function overlay(view) {
  const box = (title, body) => `<div class="overlay" role="dialog" aria-modal="true" aria-label="${title}">
    <div class="box"><h2>${title}</h2>${body}</div></div>`;
  if (view.overlay === 'over') {
    const { outcome, score } = view.result;
    return box(outcome === 'won' ? 'You won' : 'You lost',
      `<p class="score">Score <b>${score}</b></p>${button('again', 'New game')}`);
  }
  if (view.overlay === 'confirm') {
    const cost = view.uncounted ? '' : '<p>It counts as a loss.</p>';
    return box('Give up this game?',
      `${cost}${button('confirm', 'Give up')} ${button('cancel', 'Cancel')}`);
  }
  if (view.overlay === 'stats') {
    return box('Record', `${recordTable(view.record)}
      <p class="credit">Version ${VERSION}</p>${button('close', 'Close')}`);
  }
  if (view.overlay === 'notice') {
    return box(view.notice.title, `<p>${view.notice.text}</p>${button('ok', 'OK')}`);
  }
  if (view.overlay === 'ask') {
    return box('Record damaged', `${view.result ? resultLine(view.result) : ''}
      <p>Your record cannot be read. Replace it with an empty one? The old text is kept aside
      on this device. If you keep it, games are not counted.</p>
      ${button('replace', 'Replace it')} ${button('keep', 'Keep it')}`);
  }
  if (view.overlay === 'unsaved') {
    return box('Result not saved', `${view.result ? resultLine(view.result) : ''}
      <p>This device would not save it. Your last saved game is kept.</p>
      ${button('retry', 'Try again')} ${button('skip', 'Continue without saving this result')}`);
  }
  return '';
}

export function render(root, view, act, hasMenu = false) {
  root.className = 'table';
  root.innerHTML = (view.game ? mainScreen(view, hasMenu) : startScreen(hasMenu)) + overlay(view);
  root.onclick = (event) => {
    const target = event.target.closest('[data-action]');
    if (target && !target.disabled) act(target.dataset.action, target.dataset.card);
  };
}
