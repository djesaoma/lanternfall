export function createRandom(seed=1) {
  let value=(Number.isFinite(seed)?seed:1)>>>0;
  return () => {
    value=(Math.imul(value,1664525)+1013904223)>>>0;
    return value/4294967296;
  };
}
export function choose(random,items) { return items.length?items[Math.floor(random()*items.length)]:undefined; }
export const RANDOM_ALGORITHM = 'lcg32';
