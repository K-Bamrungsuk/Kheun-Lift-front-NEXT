import { z } from "zod";
import { userSchema, weightClassSchema } from "@/features/users/types";

export const liftStatusSchema = z.enum(["pending", "verified", "rejected", "revoked"]);
export type LiftStatus = z.infer<typeof liftStatusSchema>;
export const statusFilterSchema = z.enum(["all", ...liftStatusSchema.options]);
export type StatusFilter = z.infer<typeof statusFilterSchema>;

export const rejectCategorySchema = z.enum([
  "range_of_motion",
  "lockout",
  "spotter_help",
  "log_mismatch",
  "video_problem",
  "other",
]);
export type RejectCategory = z.infer<typeof rejectCategorySchema>;

export const liftSchema = z.object({
  id: z.number(),
  userId: z.number(),
  exerciseId: z.number(),
  weightClassId: z.number(),
  weight: z.number(),
  bodyWeight: z.number().nullable(),
  reps: z.number(),
  caption: z.string().nullable(),
  videoUrl: z.string().nullable(),
  status: liftStatusSchema,
  // nullish: Go's leaderboard JSON omits both, and leaderboardEntrySchema extends this
  rejectCategory: rejectCategorySchema.nullish(),
  rejectReason: z.string().nullish(),
  createdAt: z.string(),
  updatedAt: z.string(),
  user: userSchema.pick({ username: true, profileImage: true }),
  exercise: z.object({ id: z.number(), name: z.string() }),
  weightClass: weightClassSchema.pick({ id: true, name: true, gender: true }),
});
export type Lift = z.infer<typeof liftSchema>;

export const exerciseSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
});
export type Exercise = z.infer<typeof exerciseSchema>;

export type CreateLiftRequest = {
  exerciseId: number;
  weight: number;
  reps: number;
  videoUrl: string;
  caption?: string;
};
