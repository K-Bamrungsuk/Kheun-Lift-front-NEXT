import { z } from "zod";
import {
  liftSchema,
  liftStatusSchema,
  statusFilterSchema,
  type LiftStatus,
  type RejectCategory,
  type StatusFilter,
} from "@/features/lifts/types";

export const liftForAdminSchema = liftSchema.extend({
  user: liftSchema.shape.user.extend({ email: z.string() }),
  reviewer: z.object({ id: z.number(), username: z.string() }).nullable(),
  reviewedAt: z.string().nullable(),
  deletedAt: z.string().nullable(),
});
export type LiftForAdmin = z.infer<typeof liftForAdminSchema>;

export const liftPageForAdminSchema = z.object({
  lifts: z.array(liftForAdminSchema),
  total: z.number(),
  pageSize: z.number(),
  counts: z.record(liftStatusSchema, z.number()),
});
export type LiftPageForAdmin = z.infer<typeof liftPageForAdminSchema>;

export const adminLiftQuerySchema = z.object({
  status: statusFilterSchema.default("pending"),
  exerciseId: z.coerce.number().int().positive().optional(),
  search: z.string().trim().optional(),
  page: z.coerce.number().int().positive().default(1),
});

export type AdminLiftParams = {
  status: StatusFilter;
  exerciseId?: number;
  search?: string;
  page?: number;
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
