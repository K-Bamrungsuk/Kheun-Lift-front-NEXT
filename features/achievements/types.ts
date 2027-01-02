import { z } from "zod";

const achievementSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string(),
  unlockedAt: z.string(),
});
export type Achievement = z.infer<typeof achievementSchema>;

export const userAchievementsSchema = z.object({
  achievements: z.array(achievementSchema),
  total: z.number(),
});
export const SHOWN_ACHIEVEMENTS = 3;
export type UserAchievements = z.infer<typeof userAchievementsSchema>;
