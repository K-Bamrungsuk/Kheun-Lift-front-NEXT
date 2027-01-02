import { cache } from "react";
import { serverFetch } from "@/lib/api-server";
import { publicUserSchema, userAchievementsSchema, userSchema } from "./types";

export const getMe = cache(() => serverFetch("/users/me", userSchema));

export const getUser = (id: string) =>
  serverFetch(`/users/${encodeURIComponent(id)}`, publicUserSchema);

export const getUserAchievements = (id: string | number) =>
  serverFetch(`/users/${encodeURIComponent(id)}/achievements`, userAchievementsSchema);
