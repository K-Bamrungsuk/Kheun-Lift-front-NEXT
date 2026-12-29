"use client";

import { Icon } from "@/components/ui/icon";
import { CloseModalButton, ModalButton } from "@/components/ui/modal";
import { Panel } from "@/components/ui/panel";
import { activeFilters, clearedFilters } from "../filter-groups";
import type { FilterGroup } from "../types";
import { FilterLink, FilterOption } from "./filter-link";
import { useFilters } from "./filter-provider";

const genderRows = [
  { label: "Men", gender: "male" },
  { label: "Women", gender: "female" },
];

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

function FilterOptions({ group: { heading, key, options } }: { group: FilterGroup }) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">{heading}</h3>
      <div className="flex flex-wrap gap-2">
        <FilterOption variant="chip" name={key}>
          Any
        </FilterOption>
        <OptionChips name={key} options={options.filter(({ gender }) => !gender)} />
      </div>
      {options.some(({ gender }) => gender) &&
        genderRows.map((row) => (
          <div key={row.gender} className="mt-3">
            <p className="mb-1.5 text-sm text-muted">{row.label}</p>
            <div className="grid grid-cols-3 gap-2">
              <OptionChips name={key} options={options.filter(({ gender }) => gender === row.gender)} />
            </div>
          </div>
        ))}
    </div>
  );
}

function OptionChips({ name, options }: { name: string; options: FilterGroup["options"] }) {
  return options.map(({ label, value, gender }) => (
    <FilterOption key={value} variant="chip" name={name} value={value} gender={gender}>
      {label}
    </FilterOption>
  ));
}
