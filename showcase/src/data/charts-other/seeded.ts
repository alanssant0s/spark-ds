const MULBERRY_INCREMENT = 0x6d2b79f5;
const UINT32_RANGE = 4294967296;
const SHIFT_A = 15;
const SHIFT_B = 7;
const SHIFT_C = 14;
const MIX_A = 61;

/** Gerador pseudoaleatório determinístico (mulberry32): mesma semente, mesma sequência. */
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + MULBERRY_INCREMENT) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> SHIFT_A), t | 1);
    t ^= t + Math.imul(t ^ (t >>> SHIFT_B), t | MIX_A);
    return ((t ^ (t >>> SHIFT_C)) >>> 0) / UINT32_RANGE;
  };
}

/** Inteiro determinístico em [min, max]. */
export function randomIntBetween(random: () => number, min: number, max: number): number {
  return Math.floor(random() * (max - min + 1)) + min;
}

/** Lista de `length` inteiros determinísticos em [min, max]. */
export function seededInts(seed: number, length: number, min: number, max: number): number[] {
  const random = createSeededRandom(seed);
  return Array.from({ length }, () => randomIntBetween(random, min, max));
}
