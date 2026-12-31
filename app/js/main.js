// Loaded only by index.html.
import { start } from './app.js';

function secureRandom() {
  const [n] = crypto.getRandomValues(new Uint32Array(1));
  return n / 2 ** 32;
}

start(document.getElementById('app'), {
  random: secureRandom,
  newId: () => crypto.randomUUID(),
});
