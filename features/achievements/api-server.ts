import { serverFetch } from "@/lib/api-server";
import { userAchievementsSchema } from "./types";

export const getUserAchievements = (id: string | number) =>
  serverFetch(`/users/${encodeURIComponent(id)}/achievements`, userAchievementsSchema);
