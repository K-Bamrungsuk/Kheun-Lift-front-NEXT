import { Skeleton } from "@/components/ui/skeleton";

// Keep this layout in step with page.tsx so nothing shifts when the data arrives.
export default function Loading() {
  return (
    <div role="status" aria-label="Loading dashboard" className="space-y-6">
      <header>
        <Skeleton className="h-9 w-64 md:h-10" />
      </header>
      <section className="space-y-3">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-muted">
            Leaderboards
          </h2>
          <p className="mt-1 text-sm text-muted">
            A random weight class for each lift, new on every visit.
          </p>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 scroll-px-4 md:-mx-8 md:px-8 md:scroll-px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0">
          {[0, 1, 2].map((i) => (
            <div key={i} className="w-[85%] shrink-0 snap-start md:w-[45%] lg:w-auto">
              <Skeleton className="h-[34rem]" />
            </div>
          ))}
        </div>
      </section>
      <div className="grid grid-cols-3 gap-2.5">
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
        <Skeleton className="h-28" />
      </div>
      <Skeleton className="h-72" />
    </div>
  );
}
