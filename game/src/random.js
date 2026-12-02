// Lofty Letters — a small seeded random source, so a screenshot scene staged
// from a fixed seed always shows the same board. mulberry32, written here.

/** A deterministic random function seeded with `seed` (any integer). */
export function makeRng(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one item from `items` using `rng`. */
export function pick(rng, items) {
  return items[Math.floor(rng() * items.length)];
}
