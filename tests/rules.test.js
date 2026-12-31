import { position, positionKeys } from './positions.js';

const checks = [];
const check = (name, fn) => checks.push({ name, fn });

function equal(actual, expected, what) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`${what}: expected ${e}, got ${a}`);
}
function throws(fn, what) {
  try { fn(); } catch { return; }
  throw new Error(`${what}: expected an error`);
}

let R;       // rules.js
let start;   // app.js

const random = () => Math.random();
const inRoom = (g) => g.room.filter(Boolean);
/** Plays cards in order and returns the last result. */
function playAll(game, ...cards) {
  let result = { game };
  for (const card of cards) result = R.play(result.game, card);
  return result;
}

// ---------- setup ----------
check('AC-01 A new game', () => {
  const g = R.newGame(random, 'x');
  equal([g.health, g.weapon, inRoom(g).length, g.deck.length], [20, null, 4, 40], 'new game');
});
check('AC-02 The deck’s contents', () => {
  const g = R.newGame(random, 'x');
  const all = [...inRoom(g), ...g.deck];
  equal(new Set(all).size, 44, 'different cards');
  const count = (suits) => all.filter((c) => suits.includes(c[0])).length;
  equal([count('SC'), count('D'), count('H')], [26, 9, 9], 'monsters, weapons, potions');
  equal(all.filter((c) => 'DH'.includes(c[0]) && Number(c.slice(1)) > 10), [], 'high red cards');
});

// ---------- rooms ----------
check('AC-03 Avoid a room', () => {
  const g = R.avoid(position(3), random);
  equal([inRoom(g).length, g.deck.length, R.canAvoid(g)], [4, 40, false], 'after avoiding');
  throws(() => R.avoid(g, random), 'avoiding twice');
});
check('AC-04 Face a room', () => {
  const { game: g } = playAll(position(4), 'S3', 'D5', 'H7');
  equal([inRoom(g).length, g.room[3], g.deck.length, R.canAvoid(g)], [4, 'C9', 37, true], 'next room');
});
check('AC-05 No avoiding once started', () => {
  const { game: g } = R.play(position(5), 'S3');
  equal(R.canAvoid(g), false, 'canAvoid');
  equal(g.room, [null, 'D5', 'H7', 'C9'], 'cards keep their places');
});
check('AC-06 Avoiding comes back', () => {
  equal(R.canAvoid(position(6)), false, 'straight after avoiding');
  const { game: g } = playAll(position(6), 'S3', 'D5', 'H7');
  equal(R.canAvoid(g), true, 'after facing this room');
});

// ---------- fighting ----------
check('AC-07 Bare-handed', () => {
  equal(R.play(position(7), 'C12').game.health, 8, 'health');
});
check('AC-08 With a weaker weapon', () => {
  const { game: g } = R.play(position(8), 'S10');
  equal([g.health, g.slain], [15, ['S10']], 'health and slain');
});
check('AC-09 With a stronger weapon', () => {
  const { game: g } = R.play(position(9), 'C6');
  equal([g.health, g.slain], [20, ['C6']], 'health and slain');
});
check('AC-10 The weapon limit is strictly lower', () => {
  const g = position(10);
  equal(['S6', 'S12', 'S5'].map((c) => R.weaponUsable(g, c)), [false, false, true], 'usable');
});
check('AC-11 Choosing not to use the weapon', () => {
  const { game: g } = R.play(R.setBareHands(position(11), true), 'S2');
  equal([g.health, g.slain, R.weaponUsable(g, 'S14')], [18, [], true], 'after bare hands');
});
check('AC-12 A new weapon replaces the old one', () => {
  const { game: g } = R.play(position(12), 'D3');
  equal([g.weapon, g.slain], ['D3', []], 'weapon');
});

// ---------- potions ----------
check('AC-13 Healing', () => equal(R.play(position(13), 'H7').game.health, 17, 'health'));
check('AC-14 Healing stops at 20', () => equal(R.play(position(14), 'H9').game.health, 20, 'health'));
check('AC-15 Second potion in a room', () => {
  const { game: g } = playAll(position(15), 'H4', 'H9');
  equal([g.health, g.room.includes('H4'), g.room.includes('H9')], [9, false, false], 'potions');
});
check('AC-16 A potion carried to the next room', () => {
  const { game: g } = playAll(position(16), 'D4', 'H9');
  equal(g.health, 19, 'health');
});

// ---------- ending ----------
check('AC-17 Killed', () => {
  const r = R.play(position(17), 'S13');
  equal([r.outcome, r.score], ['lost', -23], 'result');
});
check('AC-18 Exactly zero is death', () => equal(R.play(position(18), 'C8').outcome, 'lost', 'outcome'));
check('AC-19 Killed by the last monster', () => {
  const r = R.play(position(19), 'S4');
  equal([r.outcome, Object.is(r.score, 0)], ['lost', true], 'result, score 0 and not -0');
});
check('AC-20 Too few cards for another room', () => {
  const r = R.play(position(20), 'H3');
  equal([r.outcome, r.score, r.game.deck.length, r.game.room.includes('S13')], ['won', 17, 2, true], 'result');
});
check('AC-21 Just enough cards for one more room', () => {
  const r = R.play(position(21), 'D5');
  equal([r.outcome, inRoom(r.game).length, r.game.room.includes('S6'), r.game.deck.length, R.canAvoid(r.game)],
    [null, 4, true, 0, false], 'next room');
});
check('AC-36 Where avoided cards go', () => {
  const before = position(36);
  const g = R.avoid(before, random);
  equal(g.deck.slice(-4).sort(), ['C9', 'D5', 'H7', 'S3'], 'bottom four');
  equal(g.deck.slice(0, 36), before.deck.slice(4), 'the rest keep their order');
  equal(before.room, ['S3', 'D5', 'H7', 'C9'], 'the old game is unchanged');
});
check('AC-41 Bare-hands switch (rules)', () => {
  throws(() => R.setBareHands(position(3), true), 'switch with no weapon');
  let g = R.setBareHands(position(41), true);
  g = R.play(g, 'H2').game;
  equal(g.bareHands, true, 'still on after a potion');
  g = R.play(g, 'C6').game;
  equal([g.health, g.slain, g.bareHands], [14, [], false], 'after bare-handed fight');
  g = R.play(g, 'S7').game;
  equal([g.health, g.slain], [14, ['S7']], 'weapon again');
});
check('AC-42 Cost preview (rules)', () => {
  equal(R.preview(position(42), 'S10'), { uses: 'weapon', cost: 5 }, 'with weapon');
  equal(R.preview(R.setBareHands(position(42), true), 'S10'), { uses: 'bare', cost: 10 }, 'bare hands');
});
check('AC-44 How a real game is won', () => {
  equal(R.canAvoid(position(44)), true, 'avoiding allowed');
  const r = playAll(position(44), 'H2', 'H3', 'D5');
  equal([r.outcome, r.score, r.game.room.includes('H4'), r.game.deck], ['won', 20, true, ['S9']], 'result');
});
check('Forbidden calls are errors', () => {
  throws(() => R.play(position(3), 'S14'), 'playing a card not in the room');
});
check('Every position is legal and fresh', () => {
  for (const key of positionKeys) {
    const g = position(key);
    const cards = [...g.deck, ...g.room, ...g.slain, g.weapon].filter(Boolean);
    equal(new Set(cards).size, cards.length, `${key} repeats a card`);
    equal(g.room.length, 4, `${key} room places`);
  }
  if (position(3).id === position(3).id) throw new Error('ids repeat');
});
check('A thousand random games always finish', () => {
  for (let n = 0; n < 1000; n++) {
    let g = R.newGame(random, 'x');
    let outcome = null;
    for (let turn = 0; outcome === null; turn++) {
      if (turn > 500) throw new Error('game did not end');
      if (R.canAvoid(g) && Math.random() < 0.2) { g = R.avoid(g, random); continue; }
      const cards = inRoom(g);
      const r = R.play(g, cards[Math.floor(Math.random() * cards.length)]);
      g = r.game;
      outcome = r.outcome;
    }
  }
});

check('A game that survives is won with exactly two cards unplayed', () => {
  for (let n = 0; n < 500; n++) {
    let g = R.newGame(random, 'x');
    let r = { outcome: null };
    while (r.outcome === null) {
      if (R.canAvoid(g) && Math.random() < 0.2) { g = R.avoid(g, random); continue; }
      r = R.play({ ...g, health: 20 }, inRoom(g)[0]);
      g = r.game;
      if (r.outcome === 'lost') throw new Error('unexpected death');
    }
    equal([r.outcome, inRoom(g).length + g.deck.length, r.score], ['won', 2, g.health], 'win');
  }
});

// ---------- screen ----------
const stage = document.getElementById('stage');
const pause = () => new Promise((done) => setTimeout(done, 450));
const card = (id) => stage.querySelector(`[data-card="${id}"]`);
const button = (action) => stage.querySelector(`[data-action="${action}"]`);
const text = () => stage.textContent.replace(/\s+/g, ' ');
function open(game) {
  stage.replaceChildren();
  const root = document.createElement('div');
  stage.append(root);
  start(root, { game, random, newId: () => `screen-${Math.random()}` });
}
function has(part) {
  if (!text().includes(part)) throw new Error(`screen should say "${part}"`);
}

check('AC-31 What the game screen shows', () => {
  open(position(31));
  has('Health 11');
  has('Deck');
  for (const id of ['S9', 'H6', 'D2']) if (!card(id)) throw new Error(`missing ${id}`);
  if (!stage.querySelector('.weapon [data-face="D7"]')) throw new Error('weapon missing');
  if (!stage.querySelector('.slain [data-face="C5"]')) throw new Error('slain monster missing');
  equal([button('avoid').disabled, button('bare').getAttribute('aria-pressed')], [true, 'true'], 'controls');
});
check('AC-32 End of a game', async () => {
  open(position(32));
  card('H3').click();
  card('H3').click();
  has('You won');
  has('Score 17');
  button('again').click();
  has('Health 20');
  if (stage.querySelector('.overlay')) throw new Error('no confirmation expected');
});
check('AC-40 Tap twice to play', async () => {
  open(position(40));
  card('S3').click();
  equal([card('S3').getAttribute('aria-pressed'), stage.querySelectorAll('[data-card]').length], ['true', 4], 'first tap');
  card('D5').click();
  equal([card('D5').getAttribute('aria-pressed'), card('S3').getAttribute('aria-pressed')], ['true', 'false'], 'moved');
  card('D5').click();
  const places = [...stage.querySelectorAll('.room > *')].map((el) => el.dataset.card || null);
  equal(places, ['S3', null, 'H7', 'C9'], 'places after equipping');
  if (!stage.querySelector('.weapon [data-face="D5"]')) throw new Error('5♦ should be equipped');
  card('S3').click();
  equal(card('S3').getAttribute('aria-pressed'), 'false', 'taps are ignored just after a play');
  await pause();
  card('S3').click();
  equal(card('S3').getAttribute('aria-pressed'), 'true', 'taps work again');
});
check('AC-41 Bare-hands switch (screen)', () => {
  open(position(3));
  equal(button('bare').disabled, true, 'greyed out with no weapon');
});
check('AC-42 The cost shows before playing', () => {
  open(position(42));
  card('S10').click();
  has('Weapon: you lose 5');
  button('bare').click();
  has('Bare hands: you lose 10');
});
check('AC-43 Start screen', () => {
  open(null);
  if (stage.querySelector('[data-card]')) throw new Error('cards were dealt');
  button('new').click();
  equal(stage.querySelectorAll('[data-card]').length, 4, 'cards after New game');
});
check('Giving up asks first (Build 1)', () => {
  open(position(3));
  button('new').click();
  has('Give up this game?');
  button('cancel').click();
  if (!card('S3')) throw new Error('game should be unchanged');
  button('new').click();
  button('confirm').click();
  has('Health 20');
});

// ---------- run ----------
async function run() {
  const list = document.getElementById('results');
  const load = [];
  try { R = await import('../app/js/rules.js'); } catch (e) { load.push(`rules.js: ${e.message}`); }
  try { ({ start } = await import('../app/js/app.js')); } catch (e) { load.push(`app.js: ${e.message}`); }
  const failed = [];
  for (const { name, fn } of checks) {
    const item = document.createElement('li');
    try {
      await fn();
      item.textContent = `pass: ${name}`;
    } catch (e) {
      failed.push(`${name}: ${e.message}`);
      item.textContent = `FAIL: ${name}: ${e.message}`;
      item.className = 'fail';
    }
    list.append(item);
  }
  stage.replaceChildren();
  window.results = { total: checks.length, failed, load };
  document.getElementById('total').textContent =
    `${checks.length - failed.length} of ${checks.length} passed` + (load.length ? ` (${load.join('; ')})` : '');
}
run();
