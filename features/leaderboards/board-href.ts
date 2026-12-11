import type { Standing } from "./types";

export function boardHref({ exercise, weightClass }: Standing) {
  const params = new URLSearchParams({ exercise: String(exercise.id) });
  if (weightClass) {
    params.set("gender", weightClass.gender);
    params.set("weightClass", String(weightClass.id));
  }
  return `/leaderboard?${params}`;
}
