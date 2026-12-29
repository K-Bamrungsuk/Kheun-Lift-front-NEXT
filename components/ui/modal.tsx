"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CloseModal, useCloseModal } from "@/hooks/use-close-modal";
import { Icon } from "./icon";

type DialogProps = {
  wide?: boolean;
  children: React.ReactNode;
};

export function ModalButton({
  label,
  className,
  trigger,
  ...props
}: DialogProps & {
  label: string;
  className: string;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={label}
        className={className}
        onClick={() => setOpen(true)}
      >
        {trigger}
      </button>
      {open && <Dialog {...props} onClose={() => setOpen(false)} />}
    </>
  );
}

export function CloseModalButton({ className, children }: { className: string; children: React.ReactNode }) {
  const close = useCloseModal();
  return (
    <button type="button" className={className} onClick={close}>
      {children}
    </button>
  );
}

export function Dialog({
  wide = false,
  locked = false,
  onClose,
  children,
}: DialogProps & { locked?: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    if (!dialog.open) dialog.showModal();
    // cacheComponents hides this page with Activity on back navigation; an open modal would leave the page inert.
    return () => dialog.close();
  }, []);

  return createPortal(
    <dialog
      ref={ref}
      // Chrome closes a dialog on repeated Esc even when cancel is prevented; "none" stops that.
      closedby={locked ? "none" : undefined}
      onCancel={(event) => {
        event.preventDefault();
        // React bubbles cancel up the component tree, so Esc in a nested dialog would also close its parent.
        event.stopPropagation();
        if (!locked) onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] ${wide ? "max-h-[95dvh] max-w-2xl" : "max-h-[85dvh] max-w-md"} overflow-y-auto rounded-2xl bg-surface text-foreground shadow-2xl backdrop:bg-background/60 backdrop:backdrop-blur-md`}
    >
      <button
        type="button"
        onClick={onClose}
        disabled={locked}
        aria-label="Close"
        className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-high hover:text-foreground disabled:opacity-60 md:right-5 md:top-5"
      >
        <Icon name="x" />
      </button>
      <CloseModal value={onClose}>{children}</CloseModal>
    </dialog>,
    document.body,
  );
}
