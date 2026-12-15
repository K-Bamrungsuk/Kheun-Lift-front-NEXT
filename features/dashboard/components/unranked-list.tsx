import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function UnrankedList({ exerciseNames }: { exerciseNames: string[] }) {
  return (
    <section aria-labelledby="standings-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="standings-title" className="text-xs font-semibold uppercase tracking-widest text-muted">
          Your standings
        </h2>
        <Link
          href="/leaderboard"
          className="flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-accent transition-colors hover:text-foreground"
        >
          Leaderboard
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </div>
      <ul className="mt-1 grid gap-2">
        {exerciseNames.map((name) => (
          <li
            key={name}
            className="grid grid-cols-[1fr_auto] items-center gap-3.5 rounded-xl bg-surface p-4"
          >
            <span className="min-w-0">
              <span className="block font-display text-lg">{name}</span>
              <span className="mt-0.5 block text-sm text-muted">Not ranked</span>
            </span>
            <strong className="text-xl font-semibold text-accent">—</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
