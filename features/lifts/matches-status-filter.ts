import type { Lift, StatusFilter } from "./types";

export function matchesStatusFilter(lift: Lift, filter: StatusFilter) {
  if (filter === "all") return true;
  return lift.status === filter;
}
