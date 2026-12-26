import { z } from "zod";
import { serverFetch } from "@/lib/api-server";
import { weightClassSchema } from "@/features/users/types";
import { leaderboardPath } from "./api";
import { leaderboardEntrySchema, standingSchema, type LeaderboardParams } from "./types";

// weightClassId and gender come straight from the URL, and Go validates them with a 400 or 404 answer.
export const getLeaderboard = (params: LeaderboardParams) =>
  serverFetch(
    leaderboardPath(params),
    z.object({ data: z.array(leaderboardEntrySchema), myStanding: standingSchema }),
    { whole: true },
  );

export const getMyStandings = () =>
  serverFetch("/leaderboards/me", z.array(standingSchema));

export const getWeightClasses = (gender: string) =>
  serverFetch(
    `/weight-classes?gender=${encodeURIComponent(gender)}`,
    z.array(weightClassSchema),
  );
