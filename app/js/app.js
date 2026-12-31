// Holds the game and reacts to taps. Importing this does nothing; call start().
import * as rules from './rules.js';
import { render } from './ui.js';

// A second tap this soon is taken to be an accident.
const TAP_PAUSE = 400;

// While a pop-up is open, only its own buttons work, from the keyboard too.
const IN_OVERLAY = {
  over: ['again'],
  confirm: ['confirm', 'cancel'],
  about: ['close'],
};

export function start(root, {
  game = null,
  random = Math.random,
  newId = () => String(random()),
} = {}) {
  const view = {
    game,
    selected: null,
    overlay: null,   // 'about', 'confirm', 'over' or null
    result: null,    // { outcome, score }
  };
  let pausedUntil = 0;

  const paused = () => Date.now() < pausedUntil;
  const pause = () => { pausedUntil = Date.now() + TAP_PAUSE; };

  const draw = () => render(root, view, act);

  function deal() {
    view.game = rules.newGame(random, newId());
    view.selected = null;
    view.overlay = null;
    view.result = null;
    pause();
  }

  function tapCard(card) {
    if (paused()) return;
    if (view.selected !== card) {
      view.selected = card;
      return;
    }
    const { game: next, outcome, score } = rules.play(view.game, card);
    view.game = next;
    view.selected = null;
    pause();
    if (outcome) {
      view.result = { outcome, score };
      view.overlay = 'over';
    }
  }

  function act(action, card) {
    if (view.overlay && !IN_OVERLAY[view.overlay].includes(action)) return;
    if (action === 'again' && paused()) return;
    if (action === 'card') tapCard(card);
    if (action === 'avoid') {
      view.game = rules.avoid(view.game, random);
      view.selected = null;
    }
    if (action === 'bare') view.game = rules.setBareHands(view.game, !view.game.bareHands);
    if (action === 'new') {
      if (view.game && !view.result) view.overlay = 'confirm';
      else deal();
    }
    if (action === 'confirm' || action === 'again') deal();
    if (action === 'about') view.overlay = 'about';
    if (action === 'cancel' || action === 'close') view.overlay = null;
    draw();
  }

  draw();
}
