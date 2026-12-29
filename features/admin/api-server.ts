import { notFound } from "next/navigation";
import { getMe } from "@/features/users/api-server";
import { serverFetch } from "@/lib/api-server";
import { adminQuery } from "./queue-href";
import {
  aiLogPageSchema,
  aiCheckStatsSchema,
  liftPageForAdminSchema,
  userForAdminSchema,
  userLiftPageForAdminSchema,
  userPageForAdminSchema,
  type AdminLiftParams,
  type AdminUserParams,
  type AiLogParams,
} from "./types";

export async function requireAdmin() {
  const me = await getMe();
  if (me.role !== "admin") notFound();
}

export function getLiftsForAdmin(params: AdminLiftParams) {
  const query = adminQuery(params);
  if (!query.has("sort")) query.set("sort", "newest");
  return serverFetch(`/admin/lifts?${query}`, liftPageForAdminSchema);
}

export const getAiLogs = (params: AiLogParams) =>
  serverFetch(`/admin/video-check-logs?${adminQuery(params)}`, aiLogPageSchema);

export const getAiCheckStats = () => serverFetch("/admin/video-check-stats", aiCheckStatsSchema);

export const getUsersForAdmin = (params: AdminUserParams) =>
  serverFetch(`/admin/users?${adminQuery(params)}`, userPageForAdminSchema);

export const getUserForAdmin = (id: string) =>
  serverFetch(`/admin/users/${encodeURIComponent(id)}`, userForAdminSchema);

export const getUserLiftsForAdmin = (id: string, params: AdminLiftParams) =>
  serverFetch(`/admin/users/${encodeURIComponent(id)}/lifts?${adminQuery(params)}`, userLiftPageForAdminSchema);
