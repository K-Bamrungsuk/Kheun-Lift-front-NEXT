import type { AdminLiftParams } from "./types";

export function liftQuery({ status, exerciseId, search, page }: AdminLiftParams) {
  const query = new URLSearchParams({ status });
  if (exerciseId) query.set("exerciseId", String(exerciseId));
  if (search) query.set("search", search);
  if (page && page > 1) query.set("page", String(page));
  return query;
}

export const queueHref = (params: AdminLiftParams) => `/admin?${liftQuery(params)}`;
