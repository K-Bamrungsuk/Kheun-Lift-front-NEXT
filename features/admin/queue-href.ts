import type { AdminLiftParams, AiLogParams } from "./types";

export function adminQuery({
  status,
  outcome,
  exerciseId,
  search,
  page,
}: Partial<AdminLiftParams & AiLogParams>) {
  const query = new URLSearchParams();
  if (status) query.set("status", status);
  if (outcome) query.set("outcome", outcome);
  if (exerciseId) query.set("exerciseId", String(exerciseId));
  if (search) query.set("search", search);
  if (page && page > 1) query.set("page", String(page));
  return query;
}

export const queueHref = (params: AdminLiftParams) => `/admin?${adminQuery(params)}`;

export const aiLogsHref = (params: AiLogParams) => `/admin/ai-logs?${adminQuery(params)}`;

export const userListHref = (params: Partial<AdminLiftParams>) => `/admin/users?${adminQuery(params)}`;

export const userLiftsHref = (userId: number, params: AdminLiftParams) =>
  `/admin/users/${userId}?${adminQuery(params)}`;
