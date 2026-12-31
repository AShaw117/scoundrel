// Original line art drawn for this app.
const svg = (body) =>
  `<svg class="art" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor">${body}</svg>`;

// Monsters 2 to 6: a cave bat.
const bat = svg(`
  <path d="M32 24c-3 0-5 2-5 5l-6-7c-7 0-15 5-19 13 5-2 9-1 11 2 3-3 7-2 9 1 2-2 5-2 7 0l3 8 3-8c2-2 5-2 7 0 2-3 6-4 9-1 2-3 6-4 11-2-4-8-12-13-19-13l-6 7c0-3-2-5-5-5z"/>
  <path d="M27 25l-2-8 6 6zM37 25l2-8-6 6z"/>`);

// Monsters 7 to 10: a skull.
const skull = svg(`
  <path fill-rule="evenodd" d="M32 6C18 6 9 15 9 28c0 8 4 13 9 16v9c0 3 2 5 5 5h18c3 0 5-2 5-5v-9c5-3 9-8 9-16C55 15 46 6 32 6zM22 25a7 7 0 1 0 .01 0zM42 25a7 7 0 1 0 .01 0zM32 38l-4 8h8z"/>
  <path fill="none" stroke="#1b1713" stroke-width="2" d="M26 49v9M32 49v9M38 49v9"/>`);

// Monsters jack to ace: a horned demon.
const demon = svg(`
  <path d="M6 6c2 11 7 17 15 18l-3 6C11 28 5 19 6 6zM58 6c-2 11-7 17-15 18l3 6c7-2 13-11 12-24z"/>
  <path fill-rule="evenodd" d="M32 17c-11 0-18 8-18 19 0 7 5 11 8 15l10 9 10-9c3-4 8-8 8-15 0-11-7-19-18-19zM19 32l11 6-9 3zM45 32l-11 6 9 3zM23 46l9 4 9-4-4 8-5-2-5 2z"/>`);

const sword = svg(`
  <path d="M50 4l10 0 0 10-28 28-10-10zM16 30l18 18-5 5-6-6-9 9 2 4-4 4-10-10 4-4 4 2 9-9-6-6z"/>`);

const flask = svg(`
  <path d="M23 4h18v6h-3v14c9 4 15 11 15 20 0 10-9 16-21 16S11 54 11 44c0-9 6-16 15-20V10h-3z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
  <path d="M16 41c5-3 10 3 16 0s11-3 16 0c1 9-6 15-16 15s-17-6-16-15z"/>`);

export function artFor(kind, value) {
  if (kind === 'weapon') return sword;
  if (kind === 'potion') return flask;
  if (value <= 6) return bat;
  if (value <= 10) return skull;
  return demon;
}
