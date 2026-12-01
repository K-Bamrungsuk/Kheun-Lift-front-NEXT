"use client";

import { Icon } from "@/components/ui/icon";
import { useMenu } from "@/components/ui/use-menu";

export function LiftMenu({
  disabled,
  onEdit,
  onDelete,
}: {
  disabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { menuRef, open, setOpen, closeOnEscape } = useMenu();

  function handleEdit() {
    setOpen(false);
    onEdit();
  }

  function handleDelete() {
    setOpen(false);
    onDelete();
  }

  const item =
    "flex min-h-11 w-full items-center px-4 text-left text-sm transition-colors hover:bg-surface-high";

  return (
    <div ref={menuRef} className="relative shrink-0" onKeyDown={closeOnEscape}>
      <button
        type="button"
        aria-label="Lift options"
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-high hover:text-foreground disabled:opacity-60"
      >
        <Icon name="more" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-10 mt-1 w-40 overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-xl"
        >
          <button type="button" role="menuitem" autoFocus onClick={handleEdit} className={item}>
            Edit
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={handleDelete}
            className={`${item} text-danger`}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}
