import type { WeightClass } from "@/features/users/types";
import { aiFlagLabels } from "./components/ai-flag-badge";
import type {
  AdminLiftParams,
  AdminUserParams,
  FilterGroup,
  QueryParams,
  WeightClassCounts,
} from "./types";

const genderGroup = {
  heading: "Gender",
  key: "gender",
  options: [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
  ],
};

function weightClassGroup(
  classes: WeightClass[],
  counts: WeightClassCounts,
  { gender, weightClassId }: AdminLiftParams | AdminUserParams,
  withNoClass = false,
): FilterGroup {
  const options = classes.map(({ id, name }) => ({ label: name, value: String(id), classId: id }));
  const all = withNoClass ? [...options, { label: "No class yet", value: "none", classId: null }] : options;

  return {
    heading: "Weight class",
    key: "weightClassId",
    note: gender ? undefined : "Choose a gender to see its classes.",
    options: all.map(({ label, value, classId }) => {
      const counted = weightClassId === undefined || String(weightClassId) === value;
      const match = counts.find((item) => (item.weightClass?.id ?? null) === classId);
      return { label, value, count: counted ? (match?.count ?? 0) : undefined };
    }),
  };
}

export function liftFilterGroups(
  params: AdminLiftParams,
  classes: WeightClass[],
  counts: WeightClassCounts,
): FilterGroup[] {
  return [
    genderGroup,
    weightClassGroup(classes, counts, params),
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

export function userFilterGroups(
  params: AdminUserParams,
  classes: WeightClass[],
  counts: WeightClassCounts,
): FilterGroup[] {
  return [
    genderGroup,
    weightClassGroup(classes, counts, params, true),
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
