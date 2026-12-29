"use client";

import { createContext, startTransition, useContext, useOptimistic } from "react";
import { adminQuery, applyFilters } from "../queue-href";
import type { QueryParams } from "../types";

type FilterState = {
  path: string;
  params: QueryParams;
  hrefFor: (changes: QueryParams) => string;
  choose: (changes: QueryParams) => void;
};

const Filters = createContext<FilterState | null>(null);

export function useFilters() {
  const filters = useContext(Filters);
  if (!filters) throw new Error("useFilters needs a FilterProvider above it.");
  return filters;
}

export function FilterProvider({
  path,
  params,
  className,
  children,
}: {
  path: string;
  params: QueryParams;
  className: string;
  children: React.ReactNode;
}) {
  const [latest, setLatest] = useOptimistic(params);

  function hrefFor(changes: QueryParams) {
    return `${path}?${adminQuery(applyFilters(latest, changes))}`;
  }

  function choose(changes: QueryParams) {
    startTransition(() => setLatest(applyFilters(latest, changes)));
  }

  return (
    <Filters value={{ path, params: latest, hrefFor, choose }}>
      <div data-pending={latest === params ? undefined : ""} className={className}>
        {children}
      </div>
    </Filters>
  );
}
