// Undo, for every game but Scoundrel. A game is its deal plus its moves, so taking a move back
// is replaying the rest. `apply(state, move)` must return a new state and change nothing.

export const newHistory = (seed) => ({ seed, moves: [], counted: false });

export const addMove = (history, move) => ({ ...history, moves: [...history.moves, move] });

/** A game that has been counted in the record is final. */
export const canUndo = (history) => !history.counted && history.moves.length > 0;

export function undo(history) {
  if (!canUndo(history)) throw new Error('There is nothing to undo.');
  return { ...history, moves: history.moves.slice(0, -1) };
}

export const markCounted = (history) => ({ ...history, counted: true });

/** The game as it now stands. `start(seed)` deals it. */
export const stateOf = (history, start, apply) => history.moves.reduce((state, move) => apply(state, move), start(history.seed));
