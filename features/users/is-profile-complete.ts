import type { User } from "./types";

// Go rejects a lift when either one is missing.
export const isProfileComplete = (user: User) => Boolean(user.gender) && user.bodyWeight != null;
