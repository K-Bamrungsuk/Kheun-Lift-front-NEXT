import { notFound } from "next/navigation";
import { getMe } from "@/features/users/api-server";
import { serverFetch } from "@/lib/api-server";
import { liftQuery } from "./queue-href";
import { liftPageForAdminSchema, type AdminLiftParams } from "./types";

export async function requireAdmin() {
  const me = await getMe();
  if (me.role !== "admin") notFound();
}

export const getLiftsForAdmin = (params: AdminLiftParams) =>
  serverFetch(`/admin/lifts?${liftQuery(params)}`, liftPageForAdminSchema);
