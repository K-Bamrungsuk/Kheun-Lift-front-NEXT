export const queueGrid =
  "grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-6";

export function LiftQueueHeader() {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
        Moderation &amp; verification
      </p>
      <h1 className="mt-1 text-3xl">Lift Verification Queue</h1>
    </div>
  );
}
