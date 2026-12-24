import type { LiftForAdmin, LiftPageForAdmin, UserLiftFilter } from "./types";

export function applyReview(
  page: LiftPageForAdmin,
  reviewed: LiftForAdmin,
  filter: UserLiftFilter,
): LiftPageForAdmin {
  if (filter === "all") {
    const lifts = page.lifts.map((lift) => {
      const isOlder = new Date(lift.updatedAt) < new Date(reviewed.updatedAt);
      return lift.id === reviewed.id && isOlder ? reviewed : lift;
    });
    return { ...page, lifts };
  }
  const lifts = page.lifts.filter((lift) => lift.id !== reviewed.id);
  return { ...page, lifts, total: page.total - (page.lifts.length - lifts.length) };
}
