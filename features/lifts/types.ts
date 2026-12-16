import { z } from "zod";
import { userSchema, weightClassSchema } from "@/features/users/types";

export const liftStatusSchema = z.enum(["pending", "verified", "rejected"]);
export type LiftStatus = z.infer<typeof liftStatusSchema>;
export type StatusFilter = LiftStatus | "all";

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
