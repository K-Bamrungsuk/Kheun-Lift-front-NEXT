import { useSyncExternalStore } from "react";
import { Dialog } from "@/components/ui/modal";
import type { LiftForAdmin, ReviewProps } from "../../types";
import { LiftReview } from "./lift-review";

const desktopQuery = "(min-width: 64rem)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function ReviewPanel({
  lift,
  onClose,
  ...props
}: Omit<ReviewProps, "lift"> & {
  lift?: LiftForAdmin;
  linkUser: boolean;
  onClose: () => void;
}) {
  const isDesktop = useSyncExternalStore(
    subscribeToDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => true,
  );

  return (
    <>
      <aside key={lift?.id} className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-xl border border-border bg-surface max-lg:hidden col-start-3 row-span-2 row-start-1">
        {isDesktop && lift ? (
          <LiftReview lift={lift} {...props} />
        ) : (
          <p className="p-5 text-sm text-muted">Select a lift to review.</p>
        )}
      </aside>
      {!isDesktop && lift && (
        <Dialog key={lift.id} wide onClose={onClose}>
          <div className="pt-12">
            <LiftReview lift={lift} {...props} />
          </div>
        </Dialog>
      )}
    </>
  );
}
