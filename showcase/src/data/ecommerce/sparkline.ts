/** Gerador pseudoaleatório determinístico (mulberry32); evita `Math.random()` na renderização. */
function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(seed: string): number {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export const SPARKLINE_POINTS = 15;
export const SPARKLINE_MIN = 5;
export const SPARKLINE_MAX = 20;

/** Série curta e estável para as miniaturas da coluna "Report". */
export function seededSeries(seed: string, length: number = SPARKLINE_POINTS, min: number = SPARKLINE_MIN, max: number = SPARKLINE_MAX): number[] {
  const next = mulberry32(hashSeed(seed));
  return Array.from({ length }, () => Math.floor(next() * (max - min + 1)) + min);
}
