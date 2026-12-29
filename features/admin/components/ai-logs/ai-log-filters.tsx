import type { AiLogPage } from "../../types";
import { tabStrip } from "../admin-page-header";
import { FilterOption } from "../filter-link";
import { SortMenu } from "../sort-menu";

const sortOptions = [
  { label: "Newest", value: "newest" },
  { label: "Oldest", value: "oldest" },
];

export function AiLogFilters({ counts }: { counts: AiLogPage["counts"] }) {
  const tabs = [
    { value: "all", label: "All", count: counts.checked + counts.autoRejected + counts.failed },
    { value: "checked", label: "Checked", count: counts.checked },
    { value: "auto_rejected", label: "Auto-rejected", count: counts.autoRejected },
    { value: "failed", label: "Failed", count: counts.failed },
  ] as const;

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className={tabStrip}>
        {tabs.map(({ value, label, count }) => (
          <FilterOption key={value} variant="segment" name="outcome" value={value}>
            <span className="whitespace-nowrap">{label}</span>
            <span className="font-display tabular-nums">({count.toLocaleString("en")})</span>
          </FilterOption>
        ))}
      </div>
      <SortMenu options={sortOptions} />
    </div>
  );
}
