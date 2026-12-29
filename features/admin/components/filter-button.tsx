"use client";

import { Icon } from "@/components/ui/icon";
import { CloseModalButton, ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { activeFilters, clearedFilters } from "../filter-groups";
import type { FilterGroup } from "../types";
import { FilterLink, FilterOption } from "./filter-link";
import { useFilters } from "./filter-provider";

export function FilterButton({ groups }: { groups: FilterGroup[] }) {
  const { params } = useFilters();
  const count = activeFilters(groups, params).length;
  const label = count > 0 ? `Filter ${count}` : "Filter";

  return (
    <ModalButton
      label={label}
      className={`flex min-h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border bg-surface px-3 text-sm transition-colors hover:bg-surface-high ${count > 0 ? "border-accent/50 text-accent" : "border-border"}`}
      trigger={
        <>
          <Icon name="filter" className="size-4" />
          {label}
        </>
      }
    >
      <Panel title="Filters">
        <div className="space-y-5">
          {groups.map((group) => (
            <FilterOptions key={group.key} group={group} />
          ))}
          <div className="flex gap-2">
            <FilterLink
              changes={clearedFilters(groups)}
              className="flex min-h-12 flex-1 items-center justify-center rounded-xl border border-border px-4 text-muted transition-colors hover:bg-surface-high"
            >
              Clear
            </FilterLink>
            <CloseModalButton className="min-h-12 flex-1 rounded-xl bg-accent px-4 font-semibold text-background">
              Done
            </CloseModalButton>
          </div>
        </div>
      </Panel>
    </ModalButton>
  );
}

function FilterOptions({ group: { heading, key, options, note } }: { group: FilterGroup }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">{heading}</h3>
      {options.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <FilterOption variant="chip" name={key}>
            Any
          </FilterOption>
          {options.map(({ label, value, count }) => (
            <FilterOption key={value} variant="chip" name={key} value={value}>
              {label}
              {count !== undefined && <span className="ml-1.5 text-xs opacity-70">{count.toLocaleString("en")}</span>}
            </FilterOption>
          ))}
        </div>
      )}
      {note && <p className="mt-2 text-sm text-muted">{note}</p>}
    </div>
  );
}
