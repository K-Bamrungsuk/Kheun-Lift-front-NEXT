import { Fragment } from "react";
import Link from "next/link";

const linkClass =
  "flex min-h-11 min-w-11 items-center justify-center rounded-lg px-3 text-sm tabular-nums transition-colors";

export function Pagination({
  page,
  pageSize,
  total,
  href,
}: {
  page: number;
  pageSize: number;
  total: number;
  href: (page: number) => string;
}) {
  const lastPage = Math.ceil(total / pageSize);
  const isEdge = (number: number) => number === 1 || number === lastPage;
  const numbers = Array.from({ length: lastPage }, (_, index) => index + 1).filter(
    (number) => isEdge(number) || Math.abs(number - page) <= 1,
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border p-4">
      <p className="text-sm tabular-nums text-muted">
        {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
      </p>
      {lastPage > 1 && (
        <div className="flex items-center gap-1">
          <StepLink label="Prev" href={page > 1 ? href(page - 1) : undefined} />
          {numbers.map((number, index) => (
            <Fragment key={number}>
              {index > 0 && number - numbers[index - 1] > 1 && (
                <span className="text-muted">…</span>
              )}
              <Link
                href={href(number)}
                replace
                className={`${linkClass} ${isEdge(number) || number === page ? "" : "max-sm:hidden"} ${number === page ? "bg-surface-high font-semibold text-accent" : "text-muted hover:bg-surface-high"}`}
              >
                {number}
              </Link>
            </Fragment>
          ))}
          <StepLink label="Next" href={page < lastPage ? href(page + 1) : undefined} />
        </div>
      )}
    </div>
  );
}

function StepLink({ label, href }: { label: string; href?: string }) {
  if (!href) return <span className={`${linkClass} text-muted/40`}>{label}</span>;
  return (
    <Link href={href} replace className={`${linkClass} text-muted hover:bg-surface-high`}>
      {label}
    </Link>
  );
}
