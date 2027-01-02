"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { WorkingOverlay } from "@/components/ui/working-overlay";
import { useCloseModal } from "@/hooks/use-close-modal";
import { useSubmit } from "@/hooks/use-submit";
import { updateShownAchievements } from "../api";
import { AchievementImage } from "../components/achievement-image";
import { AchievementText } from "../components/achievement-text";
import { SHOWN_ACHIEVEMENTS, type Achievement } from "../types";

export function ShownAchievementsForm({
  achievements,
  children,
}: {
  achievements: Achievement[];
  children: React.ReactNode;
}) {
  const router = useRouter();
  const close = useCloseModal();
  const { error, pending, run } = useSubmit();
  const [shownIds, setShownIds] = useState(achievements.slice(0, SHOWN_ACHIEVEMENTS).map(({ id }) => id));

  function toggle(id: number) {
    if (shownIds.includes(id)) {
      setShownIds(shownIds.filter((shownId) => shownId !== id));
      return;
    }
    setShownIds([...shownIds, id].slice(-SHOWN_ACHIEVEMENTS));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    run(async () => {
      await updateShownAchievements(shownIds);
      startTransition(() => {
        close();
        toast.success("Profile saved");
        router.refresh();
      });
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <ul className="space-y-4">
        {achievements.map((achievement) => (
          <li key={achievement.id}>
            <label className="flex items-center gap-4">
              <AchievementImage name={achievement.name} className="w-13" />
              <AchievementText achievement={achievement} />
              <input
                type="checkbox"
                checked={shownIds.includes(achievement.id)}
                onChange={() => toggle(achievement.id)}
                className="ml-auto size-5 shrink-0 accent-accent"
              />
            </label>
          </li>
        ))}
      </ul>
      {children}
      <div className="sticky bottom-0 -mx-5 -mb-5 mt-5 border-t border-border bg-surface px-5 py-3 md:-mx-7 md:-mb-7 md:px-7">
        {error && <p className="mb-2 text-sm text-danger">{error}</p>}
        <div className="flex items-center justify-between gap-3">
          <p className="text-xs text-muted">Choose {SHOWN_ACHIEVEMENTS} to show on your profile</p>
          <button
            type="submit"
            disabled={pending || shownIds.length < SHOWN_ACHIEVEMENTS}
            className="min-h-10 rounded-lg bg-accent px-5 text-sm font-semibold text-background disabled:opacity-60"
          >
            Save
          </button>
        </div>
      </div>
      {pending && <WorkingOverlay label="Saving" />}
    </form>
  );
}
