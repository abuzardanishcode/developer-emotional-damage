// Deterministic hashing + pseudo-random helpers shared by every feature that
// needs "same input -> same flavor text, forever" behavior (roasts,
// achievements, graveyard causes of death, dating lines, battle roasts, …).

export function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed: number): () => number {
  let a = seed;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededRng(...parts: (string | number)[]): () => number {
  return mulberry32(hashString(parts.join(":")));
}

export function seededPick<T>(arr: readonly T[], ...seedParts: (string | number)[]): T {
  const rng = seededRng(...seedParts);
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

export function seededShuffle<T>(arr: readonly T[], ...seedParts: (string | number)[]): T[] {
  const rng = seededRng(...seedParts);
  return [...arr].sort(() => rng() - 0.5);
}

export function seededInt(
  min: number,
  max: number,
  ...seedParts: (string | number)[]
): number {
  const rng = seededRng(...seedParts);
  return Math.floor(min + rng() * (max - min + 1));
}
