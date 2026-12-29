"use client";

import Form from "next/form";
import { Icon } from "@/components/ui/icon";
import { adminQuery } from "../queue-href";
import { FilterLink } from "./filter-link";
import { useFilters } from "./filter-provider";

const buttonClass =
  "grid w-11 shrink-0 place-items-center text-muted transition-colors hover:text-foreground focus-visible:-outline-offset-2!";

export function AdminSearch() {
  const { path, params, choose } = useFilters();
  const search = params.search?.toString();
  const query = adminQuery({ ...params, search: undefined, page: undefined });

  return (
    <Form
      action={path}
      replace
      scroll={false}
      onSubmit={(event) => choose({ search: String(new FormData(event.currentTarget).get("search")) })}
      className="flex min-h-11 col-span-2 min-w-0 grow rounded-xl border border-border bg-background"
    >
      {Array.from(query, ([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <input
        key={search}
        name="search"
        aria-label="Search"
        placeholder="Name, email or ID"
        defaultValue={search}
        maxLength={100}
        enterKeyHint="search"
        autoComplete="off"
        className="min-w-0 grow rounded-l-xl px-4 text-base focus-visible:-outline-offset-2!"
      />
      {search && (
        <FilterLink changes={{ search: undefined }} aria-label="Clear search" className={buttonClass}>
          <Icon name="x" />
        </FilterLink>
      )}
      <button type="submit" aria-label="Search" className={buttonClass}>
        <Icon name="search" />
      </button>
    </Form>
  );
}
