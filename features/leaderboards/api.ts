import { z } from "zod";
import { clientFetch } from "@/lib/api";
import { leaderboardEntrySchema } from "./types";

type LeaderboardParams = {
  exerciseId: number;
  weightClassId?: string;
  gender?: string;
  page?: number;
};

export function leaderboardPath({ exerciseId, weightClassId, gender, page = 1 }: LeaderboardParams) {
  const query = new URLSearchParams({ page: String(page) });
  if (gender) query.set("gender", gender);
  return (
    `/leaderboards/exercises/${exerciseId}` +
    (weightClassId ? `/weight-classes/${encodeURIComponent(weightClassId)}` : "") +
    `?${query}`
  );
}

export const getLeaderboardPage = (params: LeaderboardParams) =>
  clientFetch(leaderboardPath(params), z.array(leaderboardEntrySchema));
