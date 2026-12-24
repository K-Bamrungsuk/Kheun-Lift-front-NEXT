import { Avatar } from "@/components/ui/avatar";
import { WeightClassBadge } from "@/features/lifts/components/weight-class-badge";
import type { UserProfile } from "../types";
import { UserStats } from "./user-stats";

export function UserCard({
  user,
  label,
  avatar,
  action,
  heading: Heading = "h2",
}: {
  user: UserProfile;
  label: string;
  avatar?: React.ReactNode;
  action?: React.ReactNode;
  heading?: "h1" | "h2";
}) {
  return (
    <section className="relative rounded-xl bg-surface p-5 md:p-6">
      {action}
      <div className={`flex items-center gap-4 ${action ? "pr-10" : ""}`}>
        {avatar ?? <Avatar src={user.profileImage} alt="" className="size-16" />}
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-widest text-muted">{label}</p>
          <Heading className="mt-1 truncate text-xl font-semibold">
            {user.username}
          </Heading>
          {user.weightClass && (
            <div className="mt-2 flex">
              <WeightClassBadge name={user.weightClass.name} />
            </div>
          )}
        </div>
      </div>
      <div className="mt-5 border-t border-border pt-5">
        <UserStats user={user} />
      </div>
    </section>
  );
}
