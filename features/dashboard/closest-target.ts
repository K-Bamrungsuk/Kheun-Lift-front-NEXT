import type { Standing } from "@/features/leaderboards/types";

export function closestTargetIndex(standings: Standing[]) {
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
