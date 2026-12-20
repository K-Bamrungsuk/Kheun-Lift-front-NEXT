import { Suspense } from "react";
import { Spinner } from "./spinner";

// Children load inside Suspense so the heading shows at once; cacheComponents flags uncached fetches outside Suspense.
export function Panel({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-xl bg-surface p-5 md:p-7">
      <h2 className="mb-5 font-display text-2xl leading-7">
        {title}
      </h2>
      <Suspense fallback={<Spinner />}>{children}</Suspense>
    </section>
  );
}
