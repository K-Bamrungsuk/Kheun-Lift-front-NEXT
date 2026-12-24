import { Fact } from "@/components/ui/fact";
import type { UserProfile } from "../types";

export function UserStats({ user }: { user: UserProfile }) {
  // UTC because Go stores birthdays at UTC midnight; local time would show the day before in some zones.
  const born = user.dateOfBirth
    ? new Date(user.dateOfBirth).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      })
    : "—";

  return (
    <div className="grid grid-cols-2 gap-x-6 gap-y-4">
      {user.email && (
        <div className="col-span-2">
          <Fact label="Email">
            <p className="wrap-anywhere text-sm">{user.email}</p>
          </Fact>
        </div>
      )}
      <Fact label="Gender">
        <p className="text-sm capitalize">{user.gender ?? "—"}</p>
      </Fact>
      <Fact label="Body weight">
        <p className="text-sm tabular-nums">
          {user.bodyWeight != null ? `${user.bodyWeight} kg` : "—"}
        </p>
      </Fact>
      <Fact label="Height">
        <p className="text-sm tabular-nums">
          {user.height != null ? `${user.height} cm` : "—"}
        </p>
      </Fact>
      <Fact label="Born">
        <p className="text-sm tabular-nums">{born}</p>
      </Fact>
    </div>
  );
}
