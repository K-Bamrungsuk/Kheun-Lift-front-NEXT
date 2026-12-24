import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";

export function AchievementsCard() {
  return (
    <section className="flex flex-col gap-4 rounded-xl bg-surface p-5 md:p-6 lg:aspect-square">
      <SectionHeader title="Achievements" />
      <div className="flex flex-1 items-center gap-4 lg:flex-col lg:justify-center">
        <span className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-border text-muted lg:size-24">
          <Icon name="trophy" className="size-6 lg:size-10" />
        </span>
        <p className="text-sm text-muted">No achievements unlocked yet</p>
      </div>
    </section>
  );
}
