import { z } from "zod";
import { liftRecordSchema } from "@/features/lifts/types";
import { userSchema } from "@/features/user/types";

export const leaderboardEntrySchema = liftRecordSchema.extend({
  rank: z.number(),
  user: userSchema.pick({ id: true, username: true, profileImage: true }),
});
export type LeaderboardEntry = z.infer<typeof leaderboardEntrySchema>;
