import { z } from "zod";
import { liftSchema } from "@/features/lifts/types";
import { userSchema, weightClassSchema } from "@/features/users/types";

export const leaderboardEntrySchema = liftSchema.extend({
  rank: z.number(),
  user: userSchema.pick({ id: true, username: true, profileImage: true }),
});
export type LeaderboardEntry = z.infer<typeof leaderboardEntrySchema>;

export const standingSchema = z.object({
  exerciseId: z.number(),
  exercise: z.object({ id: z.number(), name: z.string() }),
  weightClass: weightClassSchema.pick({ id: true, gender: true }).nullable(),
  total: z.number(),
  percentAhead: z.number().nullable(),
  me: leaderboardEntrySchema.nullable(),
  above: leaderboardEntrySchema.nullable(),
  below: leaderboardEntrySchema.nullable(),
  median: leaderboardEntrySchema.nullable(),
});
export type Standing = z.infer<typeof standingSchema>;

export type LeaderboardParams = {
  exerciseId: number;
  weightClassId?: string;
  gender?: string;
  page?: number;
};
