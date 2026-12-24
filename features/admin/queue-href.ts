import type { AdminLiftParams } from "./types";

export function adminQuery({ status, exerciseId, search, page }: Partial<AdminLiftParams>) {
  const query = new URLSearchParams();
  if (status) query.set("status", status);
  if (exerciseId) query.set("exerciseId", String(exerciseId));
  if (search) query.set("search", search);
  if (page && page > 1) query.set("page", String(page));
  return query;
}

export const queueHref = (params: AdminLiftParams) => `/admin?${adminQuery(params)}`;

export const userListHref = (params: Partial<AdminLiftParams>) => `/admin/users?${adminQuery(params)}`;

export const userLiftsHref = (userId: number, params: AdminLiftParams) =>
  `/admin/users/${userId}?${adminQuery(params)}`;
