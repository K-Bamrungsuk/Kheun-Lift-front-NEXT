import type { Standing } from "./types";

type LeaderboardQuery = {
  exercise?: string | number;
  gender?: string;
  weightClass?: string | number;
};

export function leaderboardHref(query: LeaderboardQuery) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) params.set(key, String(value));
  }
  return `/leaderboard?${params}`;
}

export function boardHref({ exercise, weightClass }: Standing) {
  return leaderboardHref({
    exercise: exercise.id,
    gender: weightClass?.gender,
    weightClass: weightClass?.id,
  });
}
