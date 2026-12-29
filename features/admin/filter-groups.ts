import type { Exercise } from "@/features/lifts/types";
import type { WeightClass } from "@/features/users/types";
import { aiFlagLabels } from "./components/ai-flag-badge";
import type { AdminLiftParams, FilterGroup, QueryParams } from "./types";

const genderGroup = {
  heading: "Gender",
  key: "gender",
  options: [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ],
};

function weightClassGroup(classes: WeightClass[], withNoClass = false): FilterGroup {
  const options: FilterGroup["options"] = classes.map(({ id, name, gender }) => ({
    label: name,
    value: String(id),
    gender,
  }));
  if (withNoClass) options.push({ label: "No class yet", value: "none" });

  return { heading: "Weight class", key: "weightClassId", options };
}

export function liftFilterGroups(exercises: Exercise[], classes: WeightClass[]): FilterGroup[] {
  return [
    {
      heading: "Exercise",
      key: "exerciseId",
      options: exercises.map(({ id, name }) => ({ label: name, value: String(id) })),
    },
    genderGroup,
    weightClassGroup(classes),
    {
      heading: "AI check",
      key: "ai",
      options: [
        { label: "Flagged", value: "flagged" },
        { label: "Not flagged", value: "unflagged" },
        { label: "Check failed", value: "failed" },
        { label: "Not checked", value: "none" },
        ...Object.entries(aiFlagLabels).map(([value, label]) => ({ label, value })),
      ],
    },
    {
      heading: "Class change",
      key: "retired",
      options: [
        { label: "Off leaderboard", value: "true" },
        { label: "Not affected", value: "false" },
      ],
    },
  ];
}

export function userFilterGroups(classes: WeightClass[]): FilterGroup[] {
  return [
    genderGroup,
    weightClassGroup(classes, true),
    {
      heading: "Has lifts",
      key: "liftStatus",
      options: [
        { label: "Pending", value: "pending" },
        { label: "Verified", value: "verified" },
        { label: "Rejected", value: "rejected" },
        { label: "Revoked", value: "revoked" },
      ],
    },
    {
      heading: "Role",
      key: "role",
      options: [
        { label: "User", value: "user" },
        { label: "Admin", value: "admin" },
      ],
    },
  ];
}

export function activeFilters(groups: FilterGroup[], params: QueryParams) {
  return groups.flatMap((group) => {
    const option = group.options.find(({ value }) => value === String(params[group.key]));
    return option ? [{ group, option }] : [];
  });
}

export function clearedFilters(groups: FilterGroup[]): QueryParams {
  return Object.fromEntries(groups.map(({ key }) => [key, undefined]));
}

export function isLiftFiltered({ search, exerciseId, gender, weightClassId, ai, retired }: AdminLiftParams) {
  return [search, exerciseId, gender, weightClassId, ai, retired].some(Boolean);
}
