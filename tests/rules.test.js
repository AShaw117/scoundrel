import { position, positionKeys } from './positions.js';

const SEED_1 = ['C13', 'H7', 'C12', 'S12', 'H6', 'D7', 'H13', 'H4'];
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
let artFor; // art.js
let S;       // storage.js
let D;       // deck.js
let C;       // cards.js
let H;       // history.js
let T;       // stats.js
let startMenu; // menu.js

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

check('New games are shuffled', () => {
  const g = R.newGame(() => 0, 'x');
  equal([...g.room, ...g.deck], D.deal(R.fullDeck(), 0), 'dealt by the shared shuffle');
});
check('Avoided cards are shuffled', () => {
  equal(R.avoid(position(36), () => 0).deck.slice(-4), ['D5', 'H7', 'C9', 'S3'], 'order');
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
  equal(R.preview(g, 'S6'), { uses: 'bare', cost: 6 }, 'preview of an over-limit monster');
  for (const [monster, health, slain] of [['S6', 14, ['C6']], ['S12', 8, ['C6']], ['S5', 20, ['C6', 'S5']]]) {
    const after = R.play(position(10), monster).game;
    equal([after.health, after.slain], [health, slain], `fighting ${monster}`);
  }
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
check('What a fight will cost (rules)', () => {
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
  has(`Deck ${position(31).deck.length}`);
  for (const id of ['S9', 'H6', 'D2']) if (!card(id)) throw new Error(`missing ${id}`);
  if (!stage.querySelector('.weapon [data-face="D7"]')) throw new Error('weapon missing');
  if (!stage.querySelector('.slain [data-face="C5"]')) throw new Error('slain monster missing');
  equal([button('avoid').disabled, button('bare').getAttribute('aria-pressed')], [true, 'true'], 'controls');
});
check('AC-32 End of a game', async () => {
  open(position(32));
  card('H3').click();
  has('You won');
  has('Score 17');
  await pause();
  button('again').click();
  has('Health 20');
  if (stage.querySelector('.overlay')) throw new Error('no confirmation expected');
});
const places = () => [...stage.querySelectorAll('.room > *')].map((el) => el.dataset.card || null);
check('AC-40 One tap plays', async () => {
  open(position(40));
  card('D5').click();
  equal(places(), ['S3', null, 'H7', 'C9'], 'places after equipping');
  if (!stage.querySelector('.weapon [data-face="D5"]')) throw new Error('5♦ should be equipped');
  card('S3').click();
  equal(places(), ['S3', null, 'H7', 'C9'], 'taps are ignored just after a play');
  await pause();
  card('S3').click();
  equal(places(), [null, null, 'H7', 'C9'], 'taps work again');
});
check('AC-41 Bare-hands switch (screen)', () => {
  open(position(3));
  equal(button('bare').disabled, true, 'greyed out with no weapon');
});
check('AC-43 Start screen', () => {
  open(null);
  if (stage.querySelector('[data-card]')) throw new Error('cards were dealt');
  button('new').click();
  equal(stage.querySelectorAll('[data-card]').length, 4, 'cards after New game');
});
const wasted = () => ['H4', 'H9'].filter((id) => card(id)?.textContent.includes('No effect'));
check('AC-47 A potion that will not heal says so', () => {
  open(position(47));
  equal(wasted(), [], 'before any potion');
  card('H4').click();
  has('Health 9');
  equal(wasted(), ['H9'], 'after one potion');
  open({ ...position(47), health: 20 });
  equal(wasted(), ['H4', 'H9'], 'at full health');
});
check('AC-48 A picture for every card', () => {
  const cards = R.fullDeck();
  equal([cards.length, new Set(cards.map(artFor)).size], [44, 31], 'different pictures');
  for (const c of cards) if (!/<path[^>]* d="M/.test(artFor(c))) throw new Error(`no picture for ${c}`);
  for (let v = 2; v <= 14; v += 1) equal(artFor(`S${v}`), artFor(`C${v}`), `spades and clubs ${v}`);
});
check('Giving up asks first (Build 1)', async () => {
  open(position(13));
  card('H7').click();
  button('new').click();
  has('Give up this game?');
  button('cancel').click();
  if (stage.querySelector('.overlay')) throw new Error('Cancel should close the question');
  has('Health 17');
  button('new').click();
  button('confirm').click();
  if (stage.querySelector('.overlay')) throw new Error('Give up should close the question');
  has('Health 20');
});
check('A lost game shows its score', () => {
  open(position(17));
  card('S13').click();
  has('You lost');
  has('Score -23');
});

// F1: a quick extra tap changes nothing
check('A quick tap does not skip the result', async () => {
  open(position(32));
  card('H3').click();
  button('again').click();
  has('You won');
  await pause();
  button('again').click();
  has('Health 20');
});
check('A double tap on New game plays no card', () => {
  open(null);
  button('new').click();
  stage.querySelector('[data-card]').click();
  equal(stage.querySelectorAll('[data-card]').length, 4, 'nothing played');
});

// F2: buttons behind a pop-up do nothing, as when reached by keyboard
check('Nothing behind a pop-up responds', async () => {
  open(position(32));
  card('H3').click();
  await pause();
  card('S13').click();
  button('new').click();
  has('You won');
  has('Score 17');
  if (!card('S13')) throw new Error('the leftover card was played');

  open(position(3));
  button('new').click();
  has('Give up this game?');
  card('S3').click();
  equal(places(), ['S3', 'D5', 'H7', 'C9'], 'card behind the question');
});

check('AC-49 No About section and no credits', () => {
  open(null);
  has('Version ');
  for (const word of ['Zach Gage', 'game-icons', 'CC BY']) {
    if (stage.textContent.includes(word)) throw new Error(`credit still shown: ${word}`);
  }
  if (stage.querySelector('[data-action="about"]')) throw new Error('About on the start screen');
  button('new').click();
  if (stage.querySelector('[data-action="about"]')) throw new Error('About during a game');
});

// F5: the weapon area says what its cards are
check('AC-35 Weapon and slain monsters are labelled', () => {
  open(position(31));
  const area = stage.querySelector('section.weapon').textContent;
  for (const word of ['Weapon', 'Slain monsters']) {
    if (!area.includes(word)) throw new Error(`weapon area should say "${word}"`);
  }
});

// ---------- saving ----------
const GAME = 'test.scoundrel.game';
const RECORD = 'test.scoundrel.record';
const newStore = (storage) => S.createStore(storage, { prefix: 'test.' });
const saved = (storage, key) => JSON.parse(storage.getItem(key));
/** Storage whose writes fail while `broken` is true. */
function breakable() {
  const real = S.memoryStorage();
  const refuse = () => { throw new Error('full'); };
  return {
    broken: false,
    getItem: real.getItem,
    setItem(k, v) { if (this.broken) refuse(); real.setItem(k, v); },
    removeItem(k) { if (this.broken) refuse(); real.removeItem(k); },
  };
}
/** Opens the app on the stage over the given storage, as a fresh visit. */
function visit(storage) {
  stage.replaceChildren();
  const root = document.createElement('div');
  stage.append(root);
  const app = start(root, { storage: newStore(storage), random, newId: () => `screen-${Math.random()}` });
  return { root, app };
}
/** Storage already holding a position, and optionally a record. */
function holding(key, record) {
  const storage = breakable();
  storage.setItem(GAME, JSON.stringify(position(key)));
  if (record) storage.setItem(RECORD, typeof record === 'string' ? record : JSON.stringify(record));
  return storage;
}
const tap = async (action) => { await pause(); button(action).click(); };
const totals = (storage) => {
  const r = saved(storage, RECORD);
  return [r.wins + r.losses, r.wins, r.losses, r.currentStreak, r.longestStreak, r.bestScore];
};

check('AC-22 Resume exactly', () => {
  for (const key of [22, '22b']) {
    const storage = S.memoryStorage();
    const game = position(key);
    newStore(storage).saveGame(game);
    const back = newStore(storage).loadGame();
    equal([back.status, back.game], ['ok', { ...game, moves: 1 }], 'the game as saved');
  }
  visit(holding(22));
  equal(places(), position(22).room, 'each card in its place');
  has('Health 11');
  equal([button('avoid').disabled, button('bare').getAttribute('aria-pressed')], [true, 'true'], 'controls');
  visit(holding('22b'));
  equal(button('avoid').disabled, true, 'still cannot avoid');
});
check('AC-22 Every change is saved', async () => {
  const storage = S.memoryStorage();
  visit(storage);
  button('new').click();
  const dealt = saved(storage, GAME);
  equal(dealt.moves, 1, 'saved when dealt');
  button('avoid').click();
  equal([saved(storage, GAME).moves, saved(storage, GAME).avoidedLast], [2, true], 'saved after avoiding');
  await pause();
  stage.querySelector('[data-card]').click();
  equal(saved(storage, GAME).moves, 3, 'saved after a card');
  const before = stage.querySelector('.room').innerHTML;
  visit(storage);
  equal(stage.querySelector('.room').innerHTML, before, 'the room after reopening');

  const switching = holding(41);
  visit(switching);
  button('bare').click();
  equal(saved(switching, GAME).bareHands, true, 'saved after the switch');
});
check('Saved game: every reading check (SCHEMA.md)', () => {
  const good = { ...position(22), moves: 3 };
  const status = (text) => {
    const storage = S.memoryStorage();
    storage.setItem(GAME, text);
    return newStore(storage).loadGame().status;
  };
  equal(status(JSON.stringify(good)), 'ok', 'a good game');
  equal(newStore(S.memoryStorage()).loadGame().status, 'missing', 'nothing stored');
  for (const text of ['', 'damaged', 'null', '[]', '7', '{"version":"constructor"}']) {
    equal(status(text), 'unreadable', text);
  }
  for (const field of Object.keys(good)) {
    const without = { ...good };
    delete without[field];
    equal(status(JSON.stringify(without)), 'unreadable', `without ${field}`);
  }
  const wrong = {
    version: 2, id: '', moves: -1, deck: 'S2', room: ['S9', 'H6', 'D2'], avoidedLast: 'no',
    health: 0, weapon: 'S2', slain: ['D2'], bareHands: 1, potionUsed: null,
  };
  for (const [field, value] of Object.entries(wrong)) {
    equal(status(JSON.stringify({ ...good, [field]: value })), 'unreadable', `wrong ${field}`);
  }
  const more = {
    'one card in the room': { room: [null, null, null, 'S9'] },
    'health above 20': { health: 21 },
    'half a move': { moves: 1.5 },
    'an unknown card': { deck: ['S15'] },
    'a repeated card': { deck: ['S9'] },
    'slain without a weapon': { weapon: null, bareHands: false },
    'bare hands without a weapon': { weapon: null, slain: [] },
    'slain not falling': { slain: ['C5', 'C6'] },
    'slain equal': { slain: ['C5', 'S5'] },
  };
  for (const [what, change] of Object.entries(more)) {
    equal(status(JSON.stringify({ ...good, ...change })), 'unreadable', what);
  }
});
check('Saved record: every reading check (SCHEMA.md)', () => {
  const good = { version: 1, wins: 3, losses: 1, currentStreak: 1, longestStreak: 2, lastCounted: 'a', bestScore: -4 };
  const status = (text) => {
    const storage = S.memoryStorage();
    storage.setItem(RECORD, text);
    return newStore(storage).loadRecord().status;
  };
  equal(status(JSON.stringify(good)), 'ok', 'a good record');
  equal(status(JSON.stringify({ ...good, lastCounted: null, bestScore: null })), 'ok', 'nulls');
  for (const field of Object.keys(good)) {
    const without = { ...good };
    delete without[field];
    equal(status(JSON.stringify(without)), 'unreadable', `without ${field}`);
  }
  const wrong = [
    { version: 2 }, { wins: -1 }, { losses: '1' }, { currentStreak: 3 }, { longestStreak: 4 },
    { lastCounted: 5 }, { bestScore: 1.5 }, { bestScore: '4' },
  ];
  for (const change of wrong) {
    equal(status(JSON.stringify({ ...good, ...change })), 'unreadable', JSON.stringify(change));
  }
});
check('Saving works in the browser’s own storage, under test. keys', () => {
  const clear = () => [GAME, RECORD].forEach((k) => localStorage.removeItem(k));
  clear();
  const store = newStore(localStorage);
  equal(store.saveGame(position(22)).status, 'ok', 'saved');
  equal(store.loadGame().status, 'ok', 'read back');
  clear();
});

// ---------- record ----------
check('AC-23 Abandon a game', async () => {
  const record = { version: 1, wins: 2, losses: 0, currentStreak: 2, longestStreak: 2, lastCounted: null, bestScore: 5 };
  const storage = holding(3, record);
  visit(storage);
  const old = saved(storage, GAME).id;
  button('new').click();
  has('It counts as a loss');
  button('confirm').click();
  equal(totals(storage), [3, 2, 1, 0, 2, 5], 'record');
  if (saved(storage, GAME).id === old) throw new Error('a new game should be saved');
});
check('AC-24 Cancel abandoning', () => {
  const storage = holding(3);
  visit(storage);
  const before = storage.getItem(GAME);
  button('new').click();
  button('cancel').click();
  equal([storage.getItem(GAME), storage.getItem(RECORD)], [before, null], 'unchanged');
});
check('AC-25 No games yet', () => {
  visit(S.memoryStorage());
  button('record').click();
  const values = [...stage.querySelectorAll('.record dd')].map((el) => el.textContent);
  equal(values, ['none', '0', '0', '0', '0', '0'], 'best score, games, wins, losses, streaks');
  has('Version ');
  button('close').click();
  if (stage.querySelector('.overlay')) throw new Error('Close should close the record');
});
check('AC-26 Streaks', () => {
  const store = newStore(S.memoryStorage());
  ['won', 'won', 'lost', 'won'].forEach((outcome, i) => store.count({ id: `g${i}`, outcome, score: 1 }));
  const r = store.loadRecord().record;
  equal([r.wins + r.losses, r.wins, r.losses, r.currentStreak, r.longestStreak], [4, 3, 1, 1, 2], 'record');
});
check('AC-27 Best score includes lost games', () => {
  const store = newStore(S.memoryStorage());
  store.count({ id: 'a', outcome: 'lost', score: -23 });
  equal(store.loadRecord().record.bestScore, -23, 'after a loss');
  store.count({ id: 'b', outcome: 'won', score: 4 });
  equal(store.loadRecord().record.bestScore, 4, 'after a win');
  store.count({ id: 'c', outcome: 'abandoned', score: null });
  equal(store.loadRecord().record.bestScore, 4, 'after abandoning');
});
check('AC-28 A finished game counts once', () => {
  const storage = holding(32);
  visit(storage);
  card('H3').click();
  has('You won');
  equal([storage.getItem(GAME), totals(storage)], [null, [1, 1, 0, 1, 1, 17]], 'after winning');
  visit(storage);
  if (stage.querySelector('[data-card]')) throw new Error('the game was resumed');
  equal(totals(storage)[0], 1, 'games after reopening');

  // The app closed between writing the record and removing the game.
  const left = holding(32);
  const { id } = saved(left, GAME);
  newStore(left).count({ id, outcome: 'won', score: 17 });
  newStore(left).count({ id, outcome: 'won', score: 17 });
  equal(totals(left)[0], 1, 'the same game counted twice');
  visit(left);
  equal([left.getItem(GAME), totals(left)[0]], [null, 1], 'removed without counting again');
});
check('AC-32 A new game after game over adds no loss', async () => {
  const storage = holding(32);
  visit(storage);
  card('H3').click();
  await tap('again');
  equal(totals(storage), [1, 1, 0, 1, 1, 17], 'record');
});
check('AC-37 Damaged saved game', async () => {
  const record = { version: 1, wins: 1, losses: 0, currentStreak: 1, longestStreak: 1, lastCounted: null, bestScore: 9 };
  const storage = breakable();
  storage.setItem(GAME, 'damaged');
  storage.setItem(RECORD, JSON.stringify(record));
  visit(storage);
  has('could not be read');
  equal([storage.getItem(GAME), saved(storage, RECORD)], [null, record], 'game discarded, record unchanged');
  await tap('ok');
  if (stage.querySelector('.overlay') || !button('new')) throw new Error('should be at the start screen');
});
check('AC-38 Damaged record: kept unless agreed', async () => {
  const storage = holding(32, 'damaged');
  visit(storage);
  has('Replace it with an empty one?');
  await tap('keep');
  card('H3').click();
  has('You won');
  equal([storage.getItem(RECORD), storage.getItem(GAME)], ['damaged', null], 'kept, game not counted');
  visit(storage);
  has('Replace it with an empty one?');
  await tap('replace');
  equal([storage.getItem(`${RECORD}.damaged`), totals(storage)[0]], ['damaged', 0], 'copied, then replaced');
});
check('AC-38 Damaged record found when a game ends', async () => {
  const storage = holding(32);
  visit(storage);
  storage.setItem(RECORD, 'damaged');
  card('H3').click();
  has('Replace it with an empty one?');
  equal([storage.getItem(RECORD), storage.getItem(GAME) !== null], ['damaged', true], 'nothing written yet');
  await tap('replace');
  has('You won');
  equal([totals(storage), storage.getItem(GAME)], [[1, 1, 0, 1, 1, 17], null], 'counted after agreeing');
});
check('AC-45 Saving fails, then try again', async () => {
  const storage = holding(32);
  visit(storage);
  storage.broken = true;
  const before = storage.getItem(GAME);
  card('H3').click();
  has('Result not saved');
  has('Score 17');
  await tap('retry');
  has('Result not saved');
  equal([storage.getItem(GAME), storage.getItem(RECORD)], [before, null], 'last saved game kept');
  storage.broken = false;
  await tap('retry');
  has('You won');
  equal([totals(storage)[0], storage.getItem(GAME)], [1, null], 'counted on the second try');
});
check('AC-45 Saving fails, continue without saving', async () => {
  const storage = holding(32);
  visit(storage);
  storage.broken = true;
  card('H3').click();
  await tap('skip');
  has('You won');
  await tap('again');
  has('Health 20');
  has('Not saved');
  equal(storage.getItem(RECORD), null, 'not counted');
  storage.broken = false;
  await pause();
  stage.querySelector('[data-card]').click();
  if (text().includes('Not saved')) throw new Error('the warning should clear once a save works');
  equal(storage.getItem(RECORD), null, 'still not counted');
});
check('AC-45 A failed save while abandoning', async () => {
  const storage = holding(3);
  visit(storage);
  const { id } = saved(storage, GAME);
  storage.broken = true;
  button('new').click();
  button('confirm').click();
  has('Result not saved');
  equal(saved(storage, GAME).id, id, 'game kept');
  await tap('skip');
  has('Deck 40');
  has('Not saved');
  equal(storage.getItem(RECORD), null, 'not counted');
});
check('AC-45 A full device: the game is kept until its result is recorded', async () => {
  const storage = holding(32);
  const { setItem } = storage;
  // Only the record cannot be written; removing still works.
  storage.setItem = function (k, v) {
    if (k === RECORD) throw new Error('full');
    setItem.call(this, k, v);
  };
  visit(storage);
  const before = storage.getItem(GAME);
  card('H3').click();
  has('Result not saved');
  equal(storage.getItem(GAME), before, 'the saved game stays');
  await tap('skip');
  equal(storage.getItem(GAME), null, 'removed on continuing');
});
check('A double tap does not answer the next question', () => {
  const storage = holding(3);
  visit(storage);
  storage.broken = true;
  button('new').click();
  button('confirm').click();
  button('skip').click();
  has('Result not saved');
});
check('An update reloads only when nothing would be lost', async () => {
  const storage = holding(32);
  const { app } = visit(storage);
  equal(app.canReload(), true, 'during a saved game');
  storage.broken = true;
  card('H3').click();
  equal(app.canReload(), false, 'result not saved');
  storage.broken = false;
  await tap('retry');
  equal(app.canReload(), false, 'game over on screen');
  await tap('again');
  equal(app.canReload(), true, 'after the next deal');
  storage.broken = true;
  await pause();
  stage.querySelector('[data-card]').click();
  equal(app.canReload(), false, 'after a failed save');
});
check('AC-46 The other window redraws when told of a change', () => {
  const storage = holding(3);
  visit(storage);
  const other = newStore(storage);
  other.loadGame();
  other.removeGame();
  window.dispatchEvent(new StorageEvent('storage', { key: GAME }));
  if (stage.querySelector('[data-card]')) throw new Error('the old game is still showing');
});
check('AC-46 Two windows: writes are refused when out of date', () => {
  const storage = holding(3);
  const [a, b] = [newStore(storage), newStore(storage)];
  const game = a.loadGame().game;
  b.loadGame();
  equal(a.saveGame(game).status, 'ok', 'first window');
  equal([b.saveGame(game).status, b.removeGame(), b.count({ id: game.id, outcome: 'lost', score: -1 })],
    ['stale', 'stale', 'stale'], 'second window');
  b.loadGame();
  equal(b.saveGame(b.loadGame().game).status, 'ok', 'after reloading');
});
check('AC-46 Two windows: the game is counted once', async () => {
  const storage = holding(32);
  const second = document.createElement('div');
  const { root: first } = visit(storage);
  stage.append(second);
  start(second, { storage: newStore(storage), random });
  first.querySelector('[data-card="H3"]').click();
  second.querySelector('[data-card="H3"]').click();
  if (second.querySelector('[data-card]')) throw new Error('the second window should show the current state');
  equal(totals(storage)[0], 1, 'games');
});
check('The record opens during a game', () => {
  visit(holding(3));
  button('record').click();
  has('Best score');
  card('S3').click();
  equal(places(), ['S3', 'D5', 'H7', 'C9'], 'cards behind the record');
});

// ---------- a collection of games ----------
/** A list with Scoundrel in it, over the given storage, as a fresh visit. */
function menu(storage) {
  stage.replaceChildren();
  const root = document.createElement('div');
  stage.append(root);
  const scoundrel = {
    id: 'scoundrel', name: 'Scoundrel', about: 'cards',
    open: (element, onMenu) => start(element, { storage: newStore(storage), random, newId: () => 'menu-game', onMenu }),
    hasSaved: () => storage.getItem(GAME) !== null,
  };
  const app = startMenu(root, { games: [scoundrel], storage });
  return { root, app };
}
const shown = (selector) => [...stage.querySelectorAll(selector)].filter((el) => !el.closest('[hidden]'));
const click = (selector) => shown(selector)[0].click();

check('AC-50 A list of games', () => {
  menu(S.memoryStorage());
  equal(shown('[data-game]').map((b) => b.dataset.game), ['scoundrel'], 'games listed');
  click('[data-game="scoundrel"]');
  equal([shown('[data-game]').length, shown('[data-card]').length, shown('[data-action="new"]').length],
    [0, 0, 1], 'start screen, nothing dealt');
});
check('AC-51 Leaving a game keeps it', () => {
  const storage = holding(3);
  storage.setItem('cards.screen', 'menu');
  menu(storage);
  click('[data-game]');
  const before = [storage.getItem(GAME), storage.getItem(RECORD), places()];
  click('[data-action="menu"]');
  equal(shown('[data-card]').length, 0, 'the game is put away');
  click('[data-game]');
  equal([storage.getItem(GAME), storage.getItem(RECORD), places()], before, 'as it was');
});
check('AC-52 Reopening where I was', () => {
  const storage = holding(3);
  storage.setItem('cards.screen', 'menu');
  menu(storage);
  click('[data-game]');
  menu(storage);
  equal(shown('[data-card]').length, 4, 'the game is on screen');
  click('[data-action="menu"]');
  menu(storage);
  equal([shown('[data-game]').length, shown('[data-card]').length], [1, 0], 'the list is on screen');
});
check('AC-52 The list still works when nothing can be saved', () => {
  const storage = breakable();
  storage.broken = true;
  menu(storage);
  click('[data-game]');
  equal(shown('[data-action="new"]').length, 1, 'start screen');
});
check('A double tap on the list reaches nothing in the game', () => {
  const storage = holding(3);
  storage.setItem('cards.screen', 'menu');
  menu(storage);
  click('[data-game]');
  const before = places();
  card('D5').click();
  click('[data-action="new"]');
  equal(places(), before, 'no card played');
  if (stage.querySelector('.overlay')) throw new Error('New game was tapped');
});
check('A game that fails to open leaves the list', () => {
  stage.replaceChildren();
  const root = document.createElement('div');
  stage.append(root);
  const storage = S.memoryStorage();
  storage.setItem('cards.screen', 'broken');
  const broken = { id: 'broken', name: 'Broken', about: '', open: () => { throw new Error('test: broken game'); }, hasSaved: () => false };
  startMenu(root, { games: [broken], storage });
  equal([shown('[data-game]').length, storage.getItem('cards.screen')], [1, 'menu'], 'back at the list');
});
check('A game under way before there was a list opens at once', () => {
  menu(holding(3));
  equal(shown('[data-card]').length, 4, 'the game is on screen');
});
check('AC-53 A version 6 game and record are read unchanged', () => {
  // Exactly the text version 6 wrote.
  const game = '{"version":1,"id":"v6","moves":3,"deck":["S10","C3"],"room":[null,"S13","D3","S6"],"avoidedLast":false,"health":13,"weapon":null,"slain":[],"bareHands":false,"potionUsed":false}';
  const record = '{"version":1,"wins":2,"losses":1,"currentStreak":0,"longestStreak":2,"lastCounted":"a","bestScore":9}';
  const storage = S.memoryStorage();
  storage.setItem(GAME, game);
  storage.setItem(RECORD, record);
  menu(storage);
  has('Health 13');
  equal([storage.getItem(GAME), storage.getItem(RECORD)], [game, record], 'untouched');
});
check('AC-54 A deal can be recreated', () => {
  const deck = D.fullDeck();
  equal(D.deal(deck, 12345), D.deal(deck, 12345), 'same seed');
  if (String(D.deal(deck, 1)) === String(D.deal(deck, 2))) throw new Error('seeds 1 and 2 deal alike');
  // Fixed for good: if this changes, saved deals no longer replay.
  equal(D.deal(deck, 1).slice(0, 8), SEED_1, 'seed 1');
  equal(deck, D.fullDeck(), 'the deck passed in is unchanged');
});
check('AC-55 One deck for every game', () => {
  equal([D.fullDeck().length, new Set(D.fullDeck()).size], [52, 52], 'cards');
  equal(R.fullDeck().length, 44, 'Scoundrel');
});
check('AC-56 Classic card faces (markup)', () => {
  const faces = D.fullDeck().map((c) => C.cardFace(c));
  equal(new Set(faces).size, 52, 'different faces');
  equal(faces.filter((f) => f.includes('playing red')).length, 26, 'red cards');
  const back = C.cardFace('S14', { faceDown: true });
  if (/spades|data-face|>A</.test(back)) throw new Error('the back gives the card away');
});
check('AC-57 Undo', () => {
  const deal = (seed) => ({ seed, taken: [] });
  const apply = (state, move) => ({ ...state, taken: [...state.taken, move] });
  let h = H.newHistory(7);
  equal(H.canUndo(h), false, 'nothing to undo at the start');
  for (const move of ['a', 'b', 'c']) h = H.addMove(h, move);
  equal(H.stateOf(h, deal, apply).taken, ['a', 'b', 'c'], 'after three moves');
  equal(H.stateOf(H.undo(h), deal, apply).taken, ['a', 'b'], 'after one undo');
  const back = H.undo(H.undo(H.undo(h)));
  equal([H.stateOf(back, deal, apply), H.canUndo(back)], [deal(7), false], 'as dealt');
  equal(H.canUndo(H.markCounted(h)), false, 'a counted game is final');
  throws(() => H.undo(H.markCounted(h)), 'undoing a counted game');
});
check('AC-58 Each game has its own record', () => {
  const storage = S.memoryStorage();
  const [a, b] = ['test.a.record', 'test.b.record'].map((key) => T.recordBook(storage, key));
  a.count({ id: '1', outcome: 'won' });
  b.count({ id: '2', outcome: 'lost' });
  const before = storage.getItem('test.b.record');
  a.count({ id: '3', outcome: 'won' });
  equal(storage.getItem('test.b.record'), before, 'the other record');
  const { record } = a.load();
  equal([record.wins, record.currentStreak, record.bestScore], [2, 2, null], 'no score, no best score');
  b.count({ id: '4', outcome: 'lost' });
  equal(b.load().record.bestScore, null, 'losses without a score');
});
check('AC-59 Scoundrel has no undo', () => {
  open(position(3));
  card('D5').click();
  if (stage.querySelector('[data-action="undo"]') || /undo/i.test(stage.textContent)) {
    throw new Error('undo offered');
  }
});

// ---------- run ----------
async function run() {
  const list = document.getElementById('results');
  const load = [];
  try { R = await import('../app/js/rules.js'); } catch (e) { load.push(`rules.js: ${e.message}`); }
  try { ({ start } = await import('../app/js/app.js')); } catch (e) { load.push(`app.js: ${e.message}`); }
  try { ({ artFor } = await import('../app/js/art.js')); } catch (e) { load.push(`art.js: ${e.message}`); }
  try { S = await import('../app/js/storage.js'); } catch (e) { load.push(`storage.js: ${e.message}`); }
  try { D = await import('../app/js/deck.js'); } catch (e) { load.push(`deck.js: ${e.message}`); }
  try { C = await import('../app/js/cards.js'); } catch (e) { load.push(`cards.js: ${e.message}`); }
  try { H = await import('../app/js/history.js'); } catch (e) { load.push(`history.js: ${e.message}`); }
  try { T = await import('../app/js/stats.js'); } catch (e) { load.push(`stats.js: ${e.message}`); }
  try { ({ startMenu } = await import('../app/js/menu.js')); } catch (e) { load.push(`menu.js: ${e.message}`); }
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
