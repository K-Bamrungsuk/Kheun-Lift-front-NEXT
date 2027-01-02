import { formatLiftDate } from "@/features/lifts/format-lift-date";
import type { Achievement } from "../types";

export function AchievementText({ achievement }: { achievement: Achievement }) {
  return (
    <div className="space-y-1 text-xs text-muted">
      <p className="text-sm font-semibold text-foreground">{achievement.name}</p>
      <p>{achievement.description}</p>
      <time dateTime={achievement.unlockedAt} className="block tabular-nums">
        {formatLiftDate(achievement.unlockedAt)}
      </time>
    </div>
  );
}
