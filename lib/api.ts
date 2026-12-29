import { z } from "zod";

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export async function request<Schema extends z.ZodType>(
  path: string,
  schema: Schema,
  init: RequestInit = {},
  { whole = false }: { whole?: boolean } = {},
): Promise<z.output<Schema>> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  // Without NEXT_PUBLIC_API_URL every call goes to "undefined/..." and looks like a network failure.
  if (!baseUrl) throw new Error("NEXT_PUBLIC_API_URL is not set.");

  // Go answers 415 without this header on a JSON body; FormData sets its own multipart boundary.
  const headers = new Headers(init.headers);
  if (typeof init.body === "string") headers.set("Content-Type", "application/json");

  const res = await fetch(baseUrl + path, { ...init, headers });
  const body: unknown = await res.json().catch(() => null);

  if (!res.ok) {
    const retryAfter = res.headers.get("Retry-After");
    if (res.status === 429 && retryAfter) {
      throw new ApiError(429, `Too many tries. Try again in ${retryAfter} ${retryAfter === "1" ? "second" : "seconds"}.`);
    }
    const message = z.object({ message: z.string() }).safeParse(body).data?.message;
    throw new ApiError(res.status, message ?? "Something went wrong.");
  }

  const data = whole ? body : z.object({ data: z.unknown() }).safeParse(body).data?.data;
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    console.error(path, z.prettifyError(parsed.error));
    throw new ApiError(502, "Unexpected response from the server.");
  }
  return parsed.data;
}

export async function clientFetch<Schema extends z.ZodType>(path: string, schema: Schema, init?: RequestInit) {
  try {
    return await request(path, schema, { ...init, credentials: "include" });
  } catch (error) {
    // Go also answers 401 for a wrong password on /auth/login.
    if (error instanceof ApiError && error.status === 401 && path !== "/auth/login") {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- a full load drops the old user's state that Activity keeps
      window.location.href = "/login";
    }
    throw error;
  }
}

// Go answers 400 for a malformed id or query, 403 to a non-admin and 404 for a missing row; all mean the page does not exist.
export const isNotFound = (error: unknown) =>
  error instanceof ApiError && [400, 403, 404].includes(error.status);

export function errorMessage(error: unknown) {
  return error instanceof ApiError ? error.message : "Cannot reach the server. Please try again.";
}
