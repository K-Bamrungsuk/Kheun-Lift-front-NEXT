"use client";

import { Icon } from "@/components/ui/icon";
import { activeFilters, clearedFilters } from "../filter-groups";
import type { FilterGroup } from "../types";
import { FilterLink } from "./filter-link";
import { useFilters } from "./filter-provider";

export function FilterChips({ groups }: { groups: FilterGroup[] }) {
  const { params } = useFilters();
  const active = activeFilters(groups, params);
  if (active.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {active.map(({ group, option }) => (
        <FilterLink
          key={group.key}
          changes={{ [group.key]: undefined }}
          aria-label={`Remove ${group.heading}: ${option.label}`}
          className="flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-surface-low px-3 text-xs transition-colors hover:border-accent/50 hover:text-accent"
        >
          {group.heading}: {option.label}
          <Icon name="x" className="size-3.5" />
        </FilterLink>
      ))}
      <FilterLink
        changes={clearedFilters(groups)}
        className="flex min-h-11 items-center rounded-lg px-2 text-xs text-muted hover:text-foreground"
      >
        Clear all
      </FilterLink>
    </div>
  );
}
