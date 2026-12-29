import { z } from "zod";
import {
  liftSchema,
  liftStatusSchema,
  statusFilterSchema,
  type LiftStatus,
  type RejectCategory,
} from "@/features/lifts/types";
import { genderSchema, userSchema, weightClassSchema } from "@/features/users/types";

export const liftCountKeySchema = z.enum([...liftStatusSchema.options, "deleted"]);
export type LiftCountKey = z.infer<typeof liftCountKeySchema>;
export const userLiftFilterSchema = z.enum(["all", ...liftCountKeySchema.options]);
export type UserLiftFilter = z.infer<typeof userLiftFilterSchema>;

const aiFlagSchema = z.enum([
  "unrelated_video",
  "video_unclear",
  "exercise_mismatch",
  "reps_mismatch",
  "weight_mismatch",
  "spotter_touch",
]);
export type AiFlag = z.infer<typeof aiFlagSchema>;

const videoCheckSchema = z.object({
  status: z.enum(["queued", "done", "failed", "skipped"]),
  flags: z.array(aiFlagSchema),
  observation: z
    .object({
      summary: z.string(),
      liftVisible: z.boolean(),
      exercise: z.enum(["squat", "bench_press", "deadlift", "other", "unclear"]),
      reps: z.number().nullable(),
      weightKg: z.number().nullable(),
      spotterTouch: z.enum(["yes", "no", "unclear"]),
    })
    .nullable(),
  errorCode: z.string().nullable(),
  autoRejected: z.boolean(),
});
export type VideoCheck = z.infer<typeof videoCheckSchema>;

export const liftForAdminSchema = liftSchema.extend({
  user: liftSchema.shape.user.extend({ email: z.string() }),
  reviewer: z.object({ id: z.number(), username: z.string() }).nullable(),
  reviewedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
  videoCheck: videoCheckSchema.nullable(),
});
export type LiftForAdmin = z.infer<typeof liftForAdminSchema>;

export const liftPageForAdminSchema = z.object({
  lifts: z.array(liftForAdminSchema),
  total: z.number(),
  pageSize: z.number(),
  counts: z.record(liftStatusSchema, z.number()),
});
export type LiftPageForAdmin = z.infer<typeof liftPageForAdminSchema>;

const weightClassCountsSchema = z.array(
  z.object({ weightClass: weightClassSchema.nullable(), count: z.number() }),
);
export type WeightClassCounts = z.infer<typeof weightClassCountsSchema>;

export const liftQueuePageSchema = liftPageForAdminSchema.extend({
  weightClassCounts: weightClassCountsSchema,
});

export const userForAdminSchema = userSchema
  .pick({ id: true, username: true, email: true, profileImage: true, role: true, createdAt: true })
  .extend({
    weightClass: weightClassSchema.pick({ name: true }).nullable(),
    liftCounts: z.record(liftCountKeySchema, z.number()),
  });
export type UserForAdmin = z.infer<typeof userForAdminSchema>;

export const userPageForAdminSchema = z.object({
  users: z.array(userForAdminSchema),
  total: z.number(),
  pageSize: z.number(),
  weightClassCounts: weightClassCountsSchema,
});
export type UserPageForAdmin = z.infer<typeof userPageForAdminSchema>;

export const userLiftPageForAdminSchema = liftPageForAdminSchema.extend({
  counts: z.record(liftCountKeySchema, z.number()),
});

const aiLogSchema = z.object({
  id: z.number(),
  attempt: z.number(),
  outcome: z.string(),
  durationMs: z.number(),
  model: z.string().nullable(),
  createdAt: z.string(),
  lift: liftForAdminSchema,
});
export type AiLog = z.infer<typeof aiLogSchema>;

export const aiLogPageSchema = z.object({
  logs: z.array(aiLogSchema),
  total: z.number(),
  pageSize: z.number(),
  counts: z.object({ checked: z.number(), autoRejected: z.number(), failed: z.number() }),
});
export type AiLogPage = z.infer<typeof aiLogPageSchema>;

export const aiCheckStatsSchema = z.object({
  flagged: z.object({ lifts: z.number(), verified: z.number(), rejected: z.number(), pending: z.number() }),
  unflagged: z.object({ lifts: z.number(), verified: z.number(), rejected: z.number() }),
  autoRejected: z.number(),
  overturned: z.number(),
  missed: z.number(),
  cantOpen: z.number(),
  failed: z.number(),
  waiting: z.number(),
  unclear: z.object({
    outOf: z.number(),
    exercise: z.number(),
    reps: z.number(),
    weight: z.number(),
    spotterTouch: z.number(),
  }),
  flags: z.array(
    z.object({
      flag: aiFlagSchema,
      lifts: z.number(),
      verified: z.number(),
      rejected: z.number(),
      confirmed: z.number(),
      pending: z.number(),
    }),
  ),
});
export type AiCheckStats = z.infer<typeof aiCheckStatsSchema>;

export const adminLiftQuerySchema = z.object({
  status: statusFilterSchema.default("pending"),
  exerciseId: z.coerce.number().int().positive().optional(),
  search: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
  sort: z.enum(["newest", "oldest", "reviewed"]).optional(),
  gender: genderSchema.optional(),
  weightClassId: z.coerce.number().int().positive().optional(),
  ai: z.enum(["flagged", "unflagged", "failed", "none", ...aiFlagSchema.options]).optional(),
  retired: z.enum(["true", "false"]).optional(),
});

export const adminUserQuerySchema = adminLiftQuerySchema.pick({ search: true, page: true, gender: true }).extend({
  sort: z.enum(["newest", "oldest", "pending", "name"]).optional(),
  weightClassId: z.union([z.literal("none"), z.coerce.number().int().positive()]).optional(),
  liftStatus: liftStatusSchema.optional(),
  role: userSchema.shape.role.optional(),
});
export type AdminUserParams = Partial<z.infer<typeof adminUserQuerySchema>>;

export const userLiftQuerySchema = adminLiftQuerySchema.pick({ page: true }).extend({
  status: userLiftFilterSchema.default("all"),
});

const aiLogFilterSchema = z.enum(["all", "checked", "auto_rejected", "failed"]);
export type AiLogFilter = z.infer<typeof aiLogFilterSchema>;

export const aiLogQuerySchema = adminLiftQuerySchema.pick({ page: true }).extend({
  outcome: aiLogFilterSchema.default("all"),
});

export type AiLogParams = {
  outcome: AiLogFilter;
  page?: number;
};

export type AdminLiftParams = {
  status: UserLiftFilter;
  exerciseId?: number;
  search?: string;
  page?: number;
} & Pick<z.infer<typeof adminLiftQuerySchema>, "sort" | "gender" | "weightClassId" | "ai" | "retired">;

export type QueryParams = Record<string, string | number | undefined>;

export type SortOption = { label: string; value: string };

export type FilterGroup = {
  heading: string;
  key: string;
  options: { label: string; value: string; count?: number }[];
  note?: string;
};

export type UpdateLiftStatusRequest = {
  currentStatus: LiftStatus;
  status: Exclude<LiftStatus, "pending">;
  category?: RejectCategory;
  reason?: string;
};

export type ActionProps = {
  lift: LiftForAdmin;
  onReviewed: (lift: LiftForAdmin) => void;
  onReload: () => void;
};

export type ReviewProps = ActionProps & {
  rejecting: boolean;
  onRejectingChange: (rejecting: boolean) => void;
};
