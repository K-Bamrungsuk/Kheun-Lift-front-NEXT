import type { Standing } from "./types";

export function closestIndex(standings: Standing[]) {
  let best = 0;
  let bestGap = Infinity;
  standings.forEach(({ me, above }, i) => {
    if (!me || !above) return;
    const gap = above.weight - me.weight;
    if (gap < bestGap) {
      best = i;
      bestGap = gap;
    }
  });
  return best;
}

export function standingAt(standings: Standing[], position: number) {
  const count = standings.length;
  return standings[((position % count) + count) % count];
}
