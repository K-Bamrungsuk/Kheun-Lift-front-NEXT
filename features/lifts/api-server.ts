import { cacheLife } from "next/cache";
import { z } from "zod";
import { request } from "@/lib/api";
import { serverFetch } from "@/lib/api-server";
import { exerciseSchema, liftSchema } from "./types";

export const getMyLifts = () => serverFetch("/lifts/me", z.array(liftSchema));

export const getUserLifts = (userId: string) =>
  serverFetch(`/lifts/users/${encodeURIComponent(userId)}`, z.array(liftSchema));

// Go serves exercises publicly and they rarely change, so the server caches them and sends no cookie.
export async function getExercises() {
  "use cache";
  cacheLife("hours");
  return request("/exercises", z.array(exerciseSchema));
}
