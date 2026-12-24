/** Seeded random numbers, so the same campaign always gives the same result. */
export function rng(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const roundRandom = (v: number, r: () => number) => Math.floor(v) + (r() < v - Math.floor(v) ? 1 : 0);

/** Standard normal draw (Box–Muller). */
export const normal = (r: () => number) => Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * Math.PI * r());

/** Poisson for small means, a rounded normal for large ones. */
export function poisson(mean: number, r: () => number): number {
  if (mean <= 0) return 0;
  if (mean > 40) return Math.max(0, Math.round(mean + Math.sqrt(mean) * normal(r)));
  const limit = Math.exp(-mean);
  let k = 0;
  let p = r();
  while (p > limit) {
    k++;
    p *= r();
  }
  return k;
}

/** Split a whole-number total across weights without losing or inventing any. */
export function spread(total: number, weights: number[]): number[] {
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  let cum = 0;
  let given = 0;
  return weights.map((w) => {
    cum += w / sum;
    const upto = Math.round(total * cum);
    const v = upto - given;
    given = upto;
    return v;
  });
}
