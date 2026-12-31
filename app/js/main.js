// Loaded only by index.html.
import { start } from './app.js';

function secureRandom() {
  const [n] = crypto.getRandomValues(new Uint32Array(1));
  return n / 2 ** 32;
}

const app = start(document.getElementById('app'), {
  random: secureRandom,
  newId: () => crypto.randomUUID(),
});

// The offline copy. A new version is fetched in the background and shown by
// reloading, unless that would lose a game; it then shows at the next open.
if ('serviceWorker' in navigator) {
  const worker = navigator.serviceWorker;
  let controlled = Boolean(worker.controller);
  let reloading = false;
  worker.addEventListener('controllerchange', () => {
    // The first install takes control too, and needs no reload.
    if (!controlled) {
      controlled = true;
      return;
    }
    if (reloading || !app.canReload()) return;
    reloading = true;
    location.reload();
  });
  worker.register('sw.js', { updateViaCache: 'none' }).then((registration) => {
    const check = () => registration.update().catch(() => {});  // offline
    check();
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') check();
    });
  }).catch((error) => console.warn('Offline copy not set up:', error));
}
