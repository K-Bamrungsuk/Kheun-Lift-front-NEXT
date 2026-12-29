import type { AdminLiftParams, AdminUserParams, AiLogParams, QueryParams } from "./types";

export function adminQuery(params: QueryParams) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (!value) continue;
    if (key === "page" && value === 1) continue;
    if (key === "sort" && value === "reviewed" && params.status === "pending") continue;
    query.set(key, String(value));
  }
  return query;
}

export function applyFilters(params: QueryParams, changes: QueryParams) {
  const next: QueryParams = { ...params, page: undefined, ...changes };
  if ("gender" in changes && !("weightClassId" in changes)) next.weightClassId = undefined;
  return next;
}

export const queueHref = (params: AdminLiftParams) => `/admin?${adminQuery(params)}`;

export const aiLogsHref = (params: AiLogParams) => `/admin/ai-logs?${adminQuery(params)}`;

export const userListHref = (params: AdminUserParams) => `/admin/users?${adminQuery(params)}`;

export const userLiftsHref = (userId: number, params: AdminLiftParams) =>
  `/admin/users/${userId}?${adminQuery(params)}`;
