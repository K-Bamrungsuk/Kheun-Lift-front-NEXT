"use client";

import { Icon } from "@/components/ui/icon";
import { useMenu } from "@/hooks/use-menu";
import type { SortOption } from "../types";
import { FilterLink } from "./filter-link";
import { useFilters } from "./filter-provider";

export function SortMenu({ options }: { options: SortOption[] }) {
  const { params } = useFilters();
  const { menuRef, open, setOpen, closeOnEscape } = useMenu();
  const current = options.find(({ value }) => value === params.sort) ?? options[0];

  return (
    <div ref={menuRef} className="relative" onKeyDown={closeOnEscape}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-border bg-surface px-3 text-sm transition-colors hover:bg-surface-high"
      >
        <Icon name="sort" className="size-4" />
        {current.label}
      </button>
      {open && (
        <div className="absolute left-0 top-full z-10 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-xl">
          {options.map((option, index) => (
            <FilterLink
              key={option.value}
              changes={{ sort: index === 0 ? undefined : option.value }}
              autoFocus={index === 0}
              onClick={() => setOpen(false)}
              className={`flex min-h-11 w-full items-center rounded-lg px-3 text-sm transition-colors hover:bg-surface-high focus-visible:outline-offset-0 ${option === current ? "font-semibold text-accent" : ""}`}
            >
              {option.label}
            </FilterLink>
          ))}
        </div>
      )}
    </div>
  );
}
