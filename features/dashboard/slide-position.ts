import type { Standing } from "@/features/leaderboards/types";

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

export function standingAt(standings: Standing[], slide: number) {
  const count = standings.length;
  // slide goes below 0 when the user clicks left, and % keeps the minus sign in JS.
  return standings[((slide % count) + count) % count];
}
