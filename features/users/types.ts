import { z } from "zod";

export const genderSchema = z.enum(["male", "female"]);

export const weightClassSchema = z.object({
  id: z.number(),
  gender: genderSchema,
  name: z.string(),
});
export type WeightClass = z.infer<typeof weightClassSchema>;

export const userSchema = z.object({
  id: z.number(),
  username: z.string(),
  email: z.string(),
  role: z.enum(["user", "admin"]),
  profileImage: z.string().nullable(),
  bodyWeight: z.number().nullable(),
  height: z.number().nullable(),
  gender: genderSchema.nullable(),
  dateOfBirth: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
  weightClass: weightClassSchema.nullable(),
});
export type User = z.infer<typeof userSchema>;

export const publicUserSchema = userSchema.pick({
  id: true,
  username: true,
  profileImage: true,
  gender: true,
  bodyWeight: true,
  height: true,
  weightClass: true,
});
type PublicUser = z.infer<typeof publicUserSchema>;

// Only the profile page has dateOfBirth and email, because GET /users/:id leaves them out.
export type UserProfile = PublicUser & Partial<Pick<User, "dateOfBirth" | "email">>;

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

export type UpdateUserRequest = {
  username?: string;
  gender?: z.infer<typeof genderSchema>;
  bodyWeight?: number;
  height?: number | null;
  dateOfBirth?: string | null;
  confirmClassChange?: boolean;
};
