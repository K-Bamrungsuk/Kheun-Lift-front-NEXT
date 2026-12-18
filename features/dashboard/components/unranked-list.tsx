import { SectionHeader } from "@/components/ui/section-header";
import { ArrowLink } from "./arrow-link";

export function UnrankedList({ exerciseNames }: { exerciseNames: string[] }) {
  return (
    <section aria-labelledby="standings-title">
      <SectionHeader id="standings-title" title="Your standings">
        <ArrowLink href="/leaderboard">Leaderboard</ArrowLink>
      </SectionHeader>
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
