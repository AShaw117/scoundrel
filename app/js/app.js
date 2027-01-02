// Holds the game, saves it and reacts to taps. Importing this does nothing; call start().
import * as rules from './rules.js';
import { createStore, memoryStorage } from './storage.js';
import { render } from './ui.js';

// A second tap this soon is taken to be an accident.
const TAP_PAUSE = 400;

// While a pop-up is open, only its own buttons work, from the keyboard too.
const IN_OVERLAY = {
  over: ['again'],
  confirm: ['confirm', 'cancel'],
  stats: ['close'],
  notice: ['ok'],
  ask: ['replace', 'keep'],
  unsaved: ['retry', 'skip'],
};
// Buttons that appear where a card was just tapped, so they wait out the pause.
const AFTER_PAUSE = ['again', 'ok', 'replace', 'keep', 'retry', 'skip'];

export function start(root, {
  game = null,
  random = Math.random,
  newId = () => String(random()),
  storage = createStore(memoryStorage()),
  onMenu = null,    // shows the list of games; without it there is no button for it
} = {}) {
  const view = {
    game: null,
    overlay: null,     // a key of IN_OVERLAY, or null
    result: null,      // { outcome, score } of the game just finished
    saveFailed: false, // the screen is ahead of the saved game
    notice: null,      // { title, text }
    record: null,      // what the record screen shows
    uncounted: false,  // an unreadable record is being left in place
  };
  let pending = null;  // a finished or abandoned game whose result is not recorded yet
  let pausedUntil = 0;
  let quietUntil = 0;  // just chosen from the list: a second tap must not reach the table

  const paused = () => Date.now() < pausedUntil;
  const pause = () => { pausedUntil = Date.now() + TAP_PAUSE; };

  const draw = () => render(root, view, act, Boolean(onMenu));

  function notice(title, text) {
    view.notice = { title, text };
    view.overlay = 'notice';
  }

  function askAboutRecord() {
    if (!view.uncounted && storage.loadRecord().status === 'unreadable') view.overlay = 'ask';
  }

  /** Takes up whatever is saved: on opening, and when another window has changed it. */
  function resume(opening) {
    Object.assign(view, { game: null, overlay: null, result: null, saveFailed: false });
    pending = null;

    const found = storage.loadGame();
    if (found.status === 'ok') {
      const { status, record } = storage.loadRecord();
      // Counted already, but the app closed before the saved game was removed.
      if (status === 'ok' && record.lastCounted === found.game.id) {
        if (opening) storage.removeGame();
      } else {
        view.game = found.game;
      }
    } else if (found.status === 'unreadable') {
      const gone = storage.removeGame() === 'ok';
      notice('Saved game damaged', `Your saved game could not be read${
        gone ? ', so it was discarded' : ''}. Your record is unchanged.`);
      return;
    }
    if (opening) askAboutRecord();
  }

  function reload() {
    resume(false);
    pause();
  }

  /** Saves the game as it now is. False when another window had changed it. */
  function keep(next) {
    const saved = storage.saveGame(next);
    if (saved.status === 'stale') {
      reload();
      return false;
    }
    view.game = saved.game;
    view.saveFailed = saved.status === 'failed';
    return true;
  }

  function deal() {
    view.overlay = null;
    view.result = null;
    pause();
    keep(rules.newGame(random, newId()));
  }

  function open(overlay) {
    view.overlay = overlay;
    pause();
  }

  /** Records the pending result, then clears the saved game. */
  function settle() {
    if (storage.stale()) return reload();
    if (storage.loadRecord().status === 'unreadable') {
      if (!view.uncounted) {
        open('ask');
        return;
      }
    } else {
      const counted = storage.count(pending);
      if (counted === 'stale') return reload();
      if (counted !== 'ok') {
        open('unsaved');
        return;
      }
    }
    finish();
  }

  function finish() {
    const { outcome } = pending;
    pending = null;
    // If this fails, the record's lastCounted keeps the game from counting twice.
    if (storage.removeGame() === 'stale') return reload();
    view.saveFailed = false;
    if (outcome === 'abandoned') deal();
    else open('over');
  }

  function tapCard(card) {
    if (paused()) return;
    const { game: next, outcome, score } = rules.play(view.game, card);
    pause();
    if (!outcome) {
      keep(next);
      return;
    }
    view.game = next;
    view.result = { outcome, score };
    pending = { id: next.id, outcome, score };
    settle();
  }

  function replaceRecord() {
    const replaced = storage.replaceRecord() === 'ok';
    view.overlay = null;
    if (pending) {
      if (replaced) settle();
      else open('unsaved');
    } else if (!replaced) {
      notice('Not saved', 'The record could not be replaced, so games are not being counted.');
    }
  }

  function act(action, card) {
    if (view.overlay && !IN_OVERLAY[view.overlay].includes(action)) return;
    if (AFTER_PAUSE.includes(action) && paused()) return;
    if (action !== 'menu' && Date.now() < quietUntil) return;

    if (action === 'menu') onMenu();
    if (action === 'card') tapCard(card);
    if (action === 'avoid') keep(rules.avoid(view.game, random));
    if (action === 'bare') keep(rules.setBareHands(view.game, !view.game.bareHands));
    if (action === 'new') {
      // Another window may have replaced the damaged record since it was kept.
      if (view.uncounted && storage.loadRecord().status !== 'unreadable') view.uncounted = false;
      if (view.game && !view.result) view.overlay = 'confirm';
      else deal();
    }
    if (action === 'confirm') {
      view.overlay = null;
      pending = { id: view.game.id, outcome: 'abandoned', score: null };
      settle();
    }
    if (action === 'again') deal();
    if (action === 'cancel' || action === 'close') view.overlay = null;
    if (action === 'record') {
      view.record = storage.loadRecord();
      view.overlay = 'stats';
    }
    if (action === 'ok') {
      view.overlay = null;
      if (view.notice.title === 'Saved game damaged') askAboutRecord();
    }
    if (action === 'replace') replaceRecord();
    if (action === 'keep') {
      view.uncounted = true;
      view.overlay = null;
      if (pending) settle();
    }
    if (action === 'retry') {
      view.overlay = null;
      settle();
    }
    if (action === 'skip') {
      view.overlay = null;
      finish();
    }
    draw();
  }

  // Another window of the app has written to storage.
  window.addEventListener('storage', (event) => {
    if ((event.key === null || event.key === storage.gameKey) && storage.stale()) {
      reload();
      draw();
    }
  });

  if (game) keep(game);
  else resume(true);
  draw();

  return {
    shown: () => { quietUntil = Date.now() + TAP_PAUSE; },
    // An update may reload the page only when that would lose nothing.
    canReload: () => !view.saveFailed && !pending
      && view.overlay !== 'over' && view.overlay !== 'notice',
  };
}
