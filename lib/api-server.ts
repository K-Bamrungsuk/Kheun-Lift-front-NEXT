import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import type { z } from "zod";
import { ApiError, isNotFound, request } from "./api";

export async function serverFetch<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  options: { whole?: boolean } = {},
) {
  const cookie = (await cookies()).toString();
  try {
    return await request(path, schema, { cache: "no-store", headers: { cookie } }, options);
  } catch (error) {
    // The proxy only checks that the cookie exists, so a revoked session shows up here as 401.
    if (error instanceof ApiError && error.status === 401) redirect("/login");
    throw error;
  }
}

export function notFoundOnBadRequest(error: unknown): never {
  if (isNotFound(error)) notFound();
  throw error;
}
