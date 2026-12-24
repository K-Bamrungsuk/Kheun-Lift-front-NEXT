import { notFound } from "next/navigation";
import { getMe } from "@/features/users/api-server";
import { serverFetch } from "@/lib/api-server";
import { adminQuery } from "./queue-href";
import {
  liftPageForAdminSchema,
  userForAdminSchema,
  userLiftPageForAdminSchema,
  userPageForAdminSchema,
  type AdminLiftParams,
} from "./types";

export async function requireAdmin() {
  const me = await getMe();
  if (me.role !== "admin") notFound();
}

export const getLiftsForAdmin = (params: AdminLiftParams) =>
  serverFetch(`/admin/lifts?${adminQuery(params)}`, liftPageForAdminSchema);

export const getUsersForAdmin = (params: Partial<AdminLiftParams>) =>
  serverFetch(`/admin/users?${adminQuery(params)}`, userPageForAdminSchema);

export const getUserForAdmin = (id: string) =>
  serverFetch(`/admin/users/${encodeURIComponent(id)}`, userForAdminSchema);

export const getUserLiftsForAdmin = (id: string, params: AdminLiftParams) =>
  serverFetch(`/admin/users/${encodeURIComponent(id)}/lifts?${adminQuery(params)}`, userLiftPageForAdminSchema);
