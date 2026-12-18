import { Icon } from "@/components/ui/icon";
import { ModalButton } from "@/components/ui/modal";
import { LogLiftPanel } from "./log-lift-panel";

export function LogLiftButton({ className }: { className: string }) {
  return (
    <ModalButton
      label="Log lift"
      labelledBy="attempt-title"
      className={`flex min-h-11 items-center gap-1.5 rounded-full border border-accent/40 pl-3 pr-4 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-background ${className}`}
      trigger={
        <>
          <Icon name="plus" className="size-4" />
          Log lift
        </>
      }
    >
      <LogLiftPanel />
    </ModalButton>
  );
}
