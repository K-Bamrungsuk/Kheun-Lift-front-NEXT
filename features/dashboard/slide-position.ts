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

export function itemAtSlide<T>(items: T[], slide: number) {
  const count = items.length;
  // slide goes below 0 when the user clicks left, and % keeps the minus sign in JS.
  return items[((slide % count) + count) % count];
}
