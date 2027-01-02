"use client";

import { useState } from "react";
import { ModalButton } from "@/components/ui/modal";
import { SectionHeader } from "@/components/ui/section-header";
import { useMenu } from "@/hooks/use-menu";
import { SHOWN_ACHIEVEMENTS, type UserAchievements } from "../types";
import { AchievementImage } from "./achievement-image";
import { AchievementList } from "./achievement-list";
import { AchievementText } from "./achievement-text";

export function AchievementsCard({
  achievements,
  total,
  isOwner,
}: UserAchievements & { isOwner: boolean }) {
  const { menuRef, open, setOpen, closeOnEscape } = useMenu();
  const [activeId, setActiveId] = useState<number>();
  const shown = achievements.slice(0, SHOWN_ACHIEVEMENTS);
  const active = open ? shown.find((achievement) => achievement.id === activeId) : undefined;

  function showBubble(id: number) {
    setActiveId(id);
    setOpen(true);
  }

  return (
    <section className="flex flex-col gap-4 rounded-xl bg-surface p-5 md:p-6">
      <SectionHeader title={`Achievements ${achievements.length}/${total}`}>
        <ModalButton
          label="View all achievements"
          className="min-h-11 text-[13px] font-semibold text-accent transition-colors hover:text-foreground"
          trigger="View all"
        >
          <AchievementList achievements={achievements} total={total} isOwner={isOwner} />
        </ModalButton>
      </SectionHeader>
      <div
        ref={menuRef}
        className="relative grid w-full max-w-84 grid-cols-3 gap-5 self-center md:flex md:w-auto md:gap-4"
        onKeyDown={closeOnEscape}
      >
        {shown.map((achievement) => (
          <button
            key={achievement.id}
            type="button"
            aria-label={achievement.name}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") showBubble(achievement.id);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setOpen(false);
            }}
            onClick={() => showBubble(achievement.id)}
            className={`relative rounded-md outline-offset-2 ${achievement === active ? "outline-2 outline-foreground" : ""}`}
          >
            <AchievementImage name={achievement.name} className="w-full md:w-19.5" />
            {achievement === active && (
              <span className="absolute left-1/2 top-full z-20 mt-2.5 size-3 -translate-x-1/2 rotate-45 border-l border-t border-border bg-surface-high" />
            )}
          </button>
        ))}
        {Array.from({ length: SHOWN_ACHIEVEMENTS - shown.length }, (_, i) => (
          <AchievementImage key={i} className="w-full md:w-19.5" />
        ))}
        {active && (
          <div className="pointer-events-none absolute inset-x-0 top-full z-10 mt-4 rounded-lg border border-border bg-surface-high p-3 shadow-xl">
            <AchievementText achievement={active} />
          </div>
        )}
      </div>
      <p className="text-center text-sm text-muted">
        {shown.length > 0 ? "Hover or tap a medal for details" : "No achievements unlocked yet"}
      </p>
    </section>
  );
}
