import Form from "next/form";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";

const buttonClass =
  "grid w-11 shrink-0 place-items-center text-muted transition-colors hover:text-foreground focus-visible:-outline-offset-2!";

export function AdminSearch({
  action,
  search,
  clearHref,
  children,
}: {
  action: string;
  search?: string;
  clearHref: string;
  children?: React.ReactNode;
}) {
  return (
    <Form
      action={action}
      replace
      scroll={false}
      className="flex min-h-11 min-w-0 grow basis-64 rounded-xl border border-border bg-background"
    >
      {children}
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
        <Link href={clearHref} replace scroll={false} aria-label="Clear search" className={buttonClass}>
          <Icon name="x" />
        </Link>
      )}
      <button type="submit" aria-label="Search" className={buttonClass}>
        <Icon name="search" />
      </button>
    </Form>
  );
}
