import { Icon } from "@/components/ui/icon";

export function WeightClassBadge({ name }: { name?: string }) {
  if (!name) return <span className="text-xs text-muted">No class yet</span>;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded border border-accent/40 bg-accent/10 px-2 py-0.5 text-xs font-medium tabular-nums text-accent">
      <Icon name="weight" className="size-3.5" />
      {name} class
    </span>
  );
}
