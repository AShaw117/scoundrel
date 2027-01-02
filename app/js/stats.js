// One record per game: wins, losses and streaks, as app/data/SCHEMA.md defines them. Also the
// reading and writing of a saved entry, which never fills in anything missing or wrong.

// The record's format number, and conversions from older ones to the next. None yet: 1 is the
// first. Each kind of entry has its own number.
const RECORD = { format: 1, upgrades: {} };

/** `status` is "ok", "missing", "unreadable", or "blocked" when storage refuses to be read. */
export function readEntry(storage, key, { format, upgrades }, readable) {
  let text;
  try { text = storage.getItem(key); } catch { return { status: 'blocked' }; }
  if (text === null) return { status: 'missing' };
  try {
    let data = JSON.parse(text);
    while (Object.hasOwn(upgrades, data.version)) data = upgrades[data.version](data);
    if (data.version === format && readable(data)) return { status: 'ok', data };
  } catch { /* not JSON, or not an object */ }
  return { status: 'unreadable' };
}

/** Writes text, or removes the entry when given null. False when storage refuses. */
export function writeEntry(storage, key, text) {
  try {
    if (text === null) storage.removeItem(key);
    else storage.setItem(key, text);
    return true;
  } catch {
    return false;
  }
}

const whole = (n) => Number.isInteger(n) && n >= 0;

function readable(r) {
  return [r.wins, r.losses, r.currentStreak, r.longestStreak].every(whole)
    && r.currentStreak <= r.longestStreak && r.longestStreak <= r.wins
    && (r.lastCounted === null || typeof r.lastCounted === 'string')
    && (r.bestScore === null || Number.isInteger(r.bestScore));
}

export const emptyRecord = () => ({
  version: RECORD.format, wins: 0, losses: 0, currentStreak: 0, longestStreak: 0,
  lastCounted: null, bestScore: null,
});

/** The record after one more game: "won", "lost" or "abandoned". A game without a score
    leaves the best score alone. */
export function counted(record, { id, outcome, score = null }) {
  const next = { ...record, lastCounted: id };
  if (outcome === 'won') {
    next.wins += 1;
    next.currentStreak += 1;
    next.longestStreak = Math.max(next.longestStreak, next.currentStreak);
  } else {
    next.losses += 1;
    next.currentStreak = 0;
  }
  if (outcome !== 'abandoned' && score !== null) {
    next.bestScore = next.bestScore === null ? score : Math.max(next.bestScore, score);
  }
  return next;
}

/** The record kept under one key. */
export function recordBook(storage, key) {
  function load() {
    const { status, data } = readEntry(storage, key, RECORD, readable);
    return { status, record: status === 'missing' ? emptyRecord() : data };
  }

  /** Adds a finished or abandoned game, once: "ok", "unreadable" or "failed". */
  function count(result) {
    const { status, record } = load();
    if (status === 'unreadable') return 'unreadable';
    if (status === 'blocked') return 'failed';
    if (record.lastCounted === result.id) return 'ok';
    return writeEntry(storage, key, JSON.stringify(counted(record, result))) ? 'ok' : 'failed';
  }

  /** Only with the player's agreement: keeps the damaged text aside, then starts again. */
  function replace() {
    if (load().status !== 'unreadable') return 'ok';  // another window has replaced it
    let text;
    try { text = storage.getItem(key); } catch { return 'failed'; }
    const ok = writeEntry(storage, `${key}.damaged`, text)
      && writeEntry(storage, key, JSON.stringify(emptyRecord()));
    return ok ? 'ok' : 'failed';
  }

  return { load, count, replace };
}
