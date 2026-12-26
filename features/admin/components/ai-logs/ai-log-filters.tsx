import { FilterPill } from "@/components/ui/filter-pill";
import { aiLogsHref } from "../../queue-href";
import type { AiLogFilter, AiLogPage } from "../../types";

export function AiLogFilters({
  outcome,
  counts,
}: {
  outcome: AiLogFilter;
  counts: AiLogPage["counts"];
}) {
  const tabs = [
    { value: "all", label: "All", count: counts.checked + counts.autoRejected + counts.failed },
    { value: "checked", label: "Checked", count: counts.checked },
    { value: "auto_rejected", label: "Auto-rejected", count: counts.autoRejected },
    { value: "failed", label: "Failed", count: counts.failed },
  ] as const;

  return (
    <div className="rounded-t-xl border border-border bg-surface p-4 lg:col-span-2">
      <div className="relative flex w-fit max-w-full overflow-x-auto rounded-xl border border-border bg-surface-low p-1.5 [scrollbar-width:none]">
        {tabs.map(({ value, label, count }) => (
          <FilterPill
            key={value}
            replace
            variant="segment"
            href={aiLogsHref({ outcome: value })}
            active={outcome === value}
          >
            <span className="whitespace-nowrap">{label}</span>
            <span className="font-display tabular-nums">{count.toLocaleString("en")}</span>
          </FilterPill>
        ))}
      </div>
    </div>
  );
}
