import { Panel } from "@/components/ui/panel";
import { ShownAchievementsForm } from "../forms/shown-achievements-form";
import { SHOWN_ACHIEVEMENTS, type UserAchievements } from "../types";
import { AchievementImage } from "./achievement-image";
import { AchievementText } from "./achievement-text";

export function AchievementList({
  achievements,
  total,
  isOwner,
}: UserAchievements & { isOwner: boolean }) {
  const lockedCount = total - achievements.length;
  const locked = lockedCount > 0 && (
    <div className={achievements.length > 0 ? "mt-5 border-t border-border pt-5" : ""}>
      <p className="text-sm text-muted">{lockedCount} left to unlock</p>
      <div className="mt-3 grid grid-cols-5 gap-2.5 md:flex md:flex-wrap">
        {Array.from({ length: lockedCount }, (_, i) => (
          <AchievementImage key={i} className="w-full md:w-13" />
        ))}
      </div>
    </div>
  );

  return (
    <Panel title="Achievements">
      {isOwner && achievements.length > SHOWN_ACHIEVEMENTS ? (
        <ShownAchievementsForm achievements={achievements}>{locked}</ShownAchievementsForm>
      ) : (
        <>
          <ul className="space-y-4">
            {achievements.map((achievement) => (
              <li key={achievement.id} className="flex items-center gap-4">
                <AchievementImage name={achievement.name} className="w-13" />
                <AchievementText achievement={achievement} />
              </li>
            ))}
          </ul>
          {locked}
        </>
      )}
    </Panel>
  );
}
