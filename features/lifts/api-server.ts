import { cacheLife } from "next/cache";
import { z } from "zod";
import { request } from "@/lib/api";
import { serverFetch } from "@/lib/api-server";
import { byExerciseOrder } from "./exercise-order";
import { exerciseSchema, liftRecordSchema } from "./types";

export const getMyLifts = () => serverFetch("/lifts/me", z.array(liftRecordSchema));

export const getUserLifts = (userId: string) =>
  serverFetch(`/lifts/users/${encodeURIComponent(userId)}`, z.array(liftRecordSchema));

// Go serves exercises publicly and they rarely change, so the server caches them and sends no cookie.
export async function getExercises() {
  "use cache";
  cacheLife("hours");
  const exercises = await request("/exercises", z.array(exerciseSchema));
  return exercises.sort((a, b) => byExerciseOrder(a.name, b.name));
}
