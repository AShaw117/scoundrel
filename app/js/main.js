// Loaded only by index.html.
import { start } from './app.js';
import { createStore } from './storage.js';
import { startMenu } from './menu.js';

function secureRandom() {
  const [n] = crypto.getRandomValues(new Uint32Array(1));
  return n / 2 ** 32;
}

// Some browser settings refuse even to hand over storage. The app then says it cannot save.
function deviceStorage() {
  try {
    return window.localStorage;
  } catch (error) {
    const refuse = () => { throw error; };
    return { getItem: refuse, setItem: refuse, removeItem: refuse };
  }
}

const storage = deviceStorage();
const scoundrel = {
  id: 'scoundrel',
  name: 'Scoundrel',
  about: 'A dungeon in a deck of cards',
  hasSaved: () => storage.getItem('scoundrel.game') !== null,
  open: (element, onMenu) => start(element, {
    storage: createStore(storage),
    random: secureRandom,
    newId: () => crypto.randomUUID(),
    onMenu,
  }),
};
const app = startMenu(document.getElementById('app'), { games: [scoundrel], storage });

// The offline copy. A new version is fetched in the background and shown by
// reloading, as soon as that would lose nothing.
if ('serviceWorker' in navigator) {
  const worker = navigator.serviceWorker;
  let controlled = Boolean(worker.controller);
  let waiting = false;
  let reloading = false;
  const reloadWhenSafe = () => {
    if (!waiting || reloading || !app.canReload()) return;
    reloading = true;
    location.reload();
  };
  // A reload held back (a failed save, a result on screen) is tried again after later taps.
  document.addEventListener('click', reloadWhenSafe);
  worker.addEventListener('controllerchange', () => {
    // The first install takes control too, and needs no reload.
    if (!controlled) {
      controlled = true;
      return;
    }
    waiting = true;
    reloadWhenSafe();
  });
  worker.register('sw.js', { updateViaCache: 'none' }).then((registration) => {
    const check = () => registration.update().catch(() => {});  // offline
    check();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
  }).catch((error) => console.warn('Offline copy not set up:', error));
}
