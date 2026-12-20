export function Skeleton({ className = "" }: { className?: string }) {
  return (
    <div
      className={`rounded-xl bg-surface motion-safe:animate-pulse ${className}`}
    />
  );
}
