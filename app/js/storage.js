// Reads and writes the two saved entries, as app/data/SCHEMA.md defines them.
// Nothing missing or wrong is ever filled in: an entry is readable or it is not.
import { fullDeck, kind, value, START_HEALTH } from './rules.js';

const FORMAT = 1;
// Converts an entry from an older format number to the next. None yet: 1 is the first.
const UPGRADES = { game: {}, record: {} };

const CARDS = new Set(fullDeck());
const whole = (n) => Number.isInteger(n) && n >= 0;
const cardList = (list) => Array.isArray(list) && list.every((c) => CARDS.has(c));

function readableGame(g) {
  if (typeof g.id !== 'string' || !g.id || !whole(g.moves)) return false;
  if (![g.avoidedLast, g.bareHands, g.potionUsed].every((s) => typeof s === 'boolean')) return false;
  if (!Number.isInteger(g.health) || g.health < 1 || g.health > START_HEALTH) return false;

  if (!Array.isArray(g.room) || g.room.length !== 4) return false;
  const inRoom = g.room.filter((c) => c !== null);
  if (inRoom.length < 2 || !cardList(inRoom) || !cardList(g.deck) || !cardList(g.slain)) return false;

  if (g.weapon !== null && !(CARDS.has(g.weapon) && kind(g.weapon) === 'weapon')) return false;
  if (g.weapon === null && (g.slain.length || g.bareHands)) return false;
  const falling = g.slain.every((c, i) =>
    kind(c) === 'monster' && (i === 0 || value(c) < value(g.slain[i - 1])));
  if (!falling) return false;

  const all = [...g.deck, ...inRoom, ...g.slain, ...(g.weapon ? [g.weapon] : [])];
  return new Set(all).size === all.length;
}

function readableRecord(r) {
  return [r.wins, r.losses, r.currentStreak, r.longestStreak].every(whole)
    && r.currentStreak <= r.longestStreak && r.longestStreak <= r.wins
    && (r.lastCounted === null || typeof r.lastCounted === 'string')
    && (r.bestScore === null || Number.isInteger(r.bestScore));
}

export const emptyRecord = () => ({
  version: FORMAT, wins: 0, losses: 0, currentStreak: 0, longestStreak: 0,
  lastCounted: null, bestScore: null,
});

/** The record after one more game: "won", "lost" or "abandoned". */
function counted(record, { id, outcome, score }) {
  const next = { ...record, lastCounted: id };
  if (outcome === 'won') {
    next.wins += 1;
    next.currentStreak += 1;
    next.longestStreak = Math.max(next.longestStreak, next.currentStreak);
  } else {
    next.losses += 1;
    next.currentStreak = 0;
  }
  if (outcome !== 'abandoned') {
    next.bestScore = next.bestScore === null ? score : Math.max(next.bestScore, score);
  }
  return next;
}

/** Storage that lasts only as long as the page, for screens that must save nothing. */
export function memoryStorage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, text) => { entries.set(key, String(text)); },
    removeItem: (key) => { entries.delete(key); },
  };
}

/**
 * One window's view of the saved data. `storage` works like localStorage. A write to the game
 * is refused ("stale") when another window has changed it since this one last saw it.
 */
export function createStore(storage, { prefix = '', recordPrefix = prefix } = {}) {
  const gameKey = `${prefix}scoundrel.game`;
  const recordKey = `${recordPrefix}scoundrel.record`;

  // `status` is "ok", "missing", "unreadable", or "blocked" when storage refuses to be read.
  function read(key, upgrades, readable) {
    let text;
    try { text = storage.getItem(key); } catch { return { status: 'blocked' }; }
    if (text === null) return { status: 'missing' };
    try {
      let data = JSON.parse(text);
      while (Object.hasOwn(upgrades, data.version)) data = upgrades[data.version](data);
      if (data.version === FORMAT && readable(data)) return { status: 'ok', data };
    } catch { /* not JSON, or not an object */ }
    return { status: 'unreadable' };
  }

  function write(key, text) {
    try {
      if (text === null) storage.removeItem(key);
      else storage.setItem(key, text);
      return true;
    } catch {
      return false;
    }
  }

  // What is stored, as far as telling one save from another: the game's id and moves.
  function signature() {
    let text = null;
    try {
      text = storage.getItem(gameKey);
      const { id, moves } = JSON.parse(text);
      return `${id} ${moves}`;
    } catch {
      return text;
    }
  }

  let seen = signature();
  const stale = () => signature() !== seen;

  function loadGame() {
    seen = signature();
    const { status, data } = read(gameKey, UPGRADES.game, readableGame);
    return { status, game: data };
  }

  /** Gives back the game with its `moves` raised, whether or not it could be written. */
  function saveGame(game) {
    if (stale()) return { status: 'stale' };
    const next = { ...game, moves: game.moves + 1 };
    const ok = write(gameKey, JSON.stringify(next));
    seen = signature();
    return { status: ok ? 'ok' : 'failed', game: next };
  }

  function removeGame() {
    if (stale()) return 'stale';
    const ok = write(gameKey, null);
    seen = signature();
    return ok ? 'ok' : 'failed';
  }

  function loadRecord() {
    const { status, data } = read(recordKey, UPGRADES.record, readableRecord);
    return { status, record: status === 'missing' ? emptyRecord() : data };
  }

  /** Adds a finished or abandoned game to the record, once. */
  function count(result) {
    if (stale()) return 'stale';
    const { status, record } = loadRecord();
    if (status === 'unreadable') return 'unreadable';
    if (status === 'blocked') return 'failed';
    if (record.lastCounted === result.id) return 'ok';
    return write(recordKey, JSON.stringify(counted(record, result))) ? 'ok' : 'failed';
  }

  /** Only with the player's agreement: keeps the damaged text aside, then starts again. */
  function replaceRecord() {
    if (loadRecord().status !== 'unreadable') return 'ok';  // another window has replaced it
    let text;
    try { text = storage.getItem(recordKey); } catch { return 'failed'; }
    const ok = write(`${recordKey}.damaged`, text)
      && write(recordKey, JSON.stringify(emptyRecord()));
    return ok ? 'ok' : 'failed';
  }

  return {
    gameKey, stale, loadGame, saveGame, removeGame, loadRecord, count, replaceRecord,
  };
}
