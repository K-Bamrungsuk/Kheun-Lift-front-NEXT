import { z } from "zod";
import { clientFetch } from "@/lib/api";

export const updateShownAchievements = (shownIds: number[]) =>
  clientFetch("/users/me/achievements", z.unknown(), {
    method: "PATCH",
    body: JSON.stringify({ shownIds }),
  });
