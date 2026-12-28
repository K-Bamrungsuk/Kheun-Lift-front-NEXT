import { Fact } from "@/components/ui/fact";
import { formatLiftDateTime } from "../format-lift-date";
import type { Lift } from "../types";
import { LiftStatusBadge } from "./lift-status-badge";
import { LiftValue } from "./lift-value";
import { WeightClassBadge } from "./weight-class-badge";

export function LiftFacts({ lift, showStatus = false }: { lift: Lift; showStatus?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-5">
      <Fact label="Exercise">
        <span className="font-display text-xl">{lift.exercise.name}</span>
      </Fact>
      <Fact label="Load">
        <span className="font-display text-xl">
          <LiftValue lift={lift} />
        </span>
      </Fact>
      <Fact label="Weight class">
        <WeightClassBadge name={lift.weightClass.name} />
      </Fact>
      {showStatus && (
        <Fact label="Status">
          <LiftStatusBadge status={lift.status} />
        </Fact>
      )}
      <Fact label="Submitted">
        <time dateTime={lift.createdAt} className="text-sm tabular-nums">
          {formatLiftDateTime(lift.createdAt)}
        </time>
      </Fact>
    </div>
  );
}
