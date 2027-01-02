// The list of games, and which screen was last open. Each game is made the first time it is
// chosen and then kept, so leaving it loses nothing. Importing this does nothing.
import { VERSION } from './version.js';

const SCREEN_KEY = 'cards.screen';

/**
 * `games` is a list of { id, name, about, open(element, onMenu), hasSaved() }; `open` returns
 * an object with canReload() and shown(). `storage` works like localStorage and only remembers
 * the screen.
 */
export function startMenu(root, { games, storage }) {
  const opened = new Map();
  const list = document.createElement('main');
  list.className = 'table';
  root.replaceChildren(list);

  list.innerHTML = `<section class="start">
    <h1>Games</h1>
    ${games.map((g) => `<button type="button" data-game="${g.id}">${g.name}<small>${g.about}</small></button>`).join('')}
    <p class="credit">Version ${VERSION}</p>
  </section>`;

  function remember(screen) {
    // Only a convenience: if it cannot be saved, the app opens on the list next time.
    try { storage.setItem(SCREEN_KEY, screen); } catch { /* nothing of the player's is lost */ }
  }

  function show(id) {
    const game = games.find((g) => g.id === id);
    list.hidden = Boolean(game);
    for (const { element } of opened.values()) element.hidden = true;
    if (!game) return;
    if (!opened.has(id)) {
      const element = document.createElement('main');
      root.append(element);
      try {
        opened.set(id, { element, app: game.open(element, () => choose('menu')) });
      } catch (error) {
        // One broken game must not lock the player out of the others.
        console.error(error);
        element.remove();
        list.hidden = false;
        remember('menu');
        return;
      }
    }
    opened.get(id).element.hidden = false;
  }

  function choose(screen) {
    remember(screen);
    show(screen);
    opened.get(screen)?.app.shown();
  }

  list.onclick = (event) => {
    const target = event.target.closest('[data-game]');
    if (target) choose(target.dataset.game);
  };

  let last = null;
  try {
    // No screen yet, but a game under way: an update from before there was a list.
    last = storage.getItem(SCREEN_KEY) ?? games.find((g) => g.hasSaved())?.id ?? null;
  } catch { /* start at the list */ }
  show(last);

  return {
    canReload: () => [...opened.values()].every(({ app }) => app.canReload()),
  };
}
