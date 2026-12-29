"use client";

import Link from "next/link";
import { FilterPill } from "@/components/ui/filter-pill";
import type { QueryParams } from "../types";
import { useFilters } from "./filter-provider";

export function FilterLink({
  changes,
  ...props
}: Omit<React.ComponentProps<typeof Link>, "href"> & { changes: QueryParams }) {
  const { hrefFor, choose } = useFilters();
  return (
    <Link {...props} href={hrefFor(changes)} replace scroll={false} onNavigate={() => choose(changes)} />
  );
}

export function FilterOption({
  name,
  value,
  variant,
  children,
}: Pick<React.ComponentProps<typeof FilterPill>, "variant" | "children"> & {
  name: string;
  value?: string | number;
}) {
  const { params, hrefFor, choose } = useFilters();
  const changes = { [name]: value };
  return (
    <FilterPill
      replace
      variant={variant}
      href={hrefFor(changes)}
      active={String(params[name]) === String(value)}
      onNavigate={() => choose(changes)}
    >
      {children}
    </FilterPill>
  );
}
