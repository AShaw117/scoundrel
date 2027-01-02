// Reads and writes Scoundrel's two saved entries, as app/data/SCHEMA.md defines them.
// Nothing missing or wrong is ever filled in: an entry is readable or it is not.
import { fullDeck, kind, value, START_HEALTH } from './rules.js';
import { readEntry, writeEntry, recordBook } from './stats.js';

// The saved game's format number, and conversions from older ones to the next. None yet.
const GAME = { format: 1, upgrades: {} };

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

  const book = recordBook(storage, recordKey);
  const write = (key, text) => writeEntry(storage, key, text);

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
    const { status, data } = readEntry(storage, gameKey, GAME, readableGame);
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

  /** Adds a finished or abandoned game to the record, once. */
  const count = (result) => (stale() ? 'stale' : book.count(result));

  return {
    gameKey, stale, loadGame, saveGame, removeGame, count,
    loadRecord: book.load, replaceRecord: book.replace,
  };
}
