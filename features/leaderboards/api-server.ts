import { z } from "zod";
import { serverFetch } from "@/lib/api-server";
import { byExerciseOrder } from "@/features/lifts/exercise-order";
import { weightClassSchema } from "@/features/users/types";
import { leaderboardEntrySchema, standingSchema } from "./types";

// weightClassId and gender come straight from the URL, and Go validates them with a 400 or 404 answer.
export const getLeaderboard = ({
  exerciseId,
  weightClassId,
  gender,
}: {
  exerciseId: number;
  weightClassId?: string;
  gender?: string;
}) =>
  serverFetch(
    `/leaderboards/exercises/${exerciseId}` +
      (weightClassId
        ? `/weight-classes/${encodeURIComponent(weightClassId)}`
        : "") +
      (gender ? `?gender=${encodeURIComponent(gender)}` : ""),
    z.object({ data: z.array(leaderboardEntrySchema), myStanding: standingSchema }),
    { whole: true },
  );

export async function getMyStandings() {
  const standings = await serverFetch("/leaderboards/me", z.array(standingSchema));
  return standings.sort((a, b) => byExerciseOrder(a.exercise.name, b.exercise.name));
}

export const getWeightClasses = (gender: string) =>
  serverFetch(
    `/weight-classes?gender=${encodeURIComponent(gender)}`,
    z.array(weightClassSchema),
  );
