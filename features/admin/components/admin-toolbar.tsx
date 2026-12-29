import type { FilterGroup, SortOption } from "../types";
import { AdminSearch } from "./admin-search";
import { FilterButton } from "./filter-button";
import { SortMenu } from "./sort-menu";

export function AdminToolbar({ sortOptions, groups }: { sortOptions: SortOption[]; groups: FilterGroup[] }) {
  return (
    <div className="grid min-w-0 grow basis-96 grid-cols-2 gap-3 sm:flex">
      <AdminSearch />
      <SortMenu options={sortOptions} />
      <FilterButton groups={groups} />
    </div>
  );
}
