import { useEffect, useRef, useState } from "react";

export function useMenu() {
  const menuRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Safari does not focus clicked buttons, so blur is not enough to close the menu.
  useEffect(() => {
    if (!open) return;

    function closeOnOutsideClick(event: PointerEvent) {
      const menu = menuRef.current;
      const target = event.target;

      if (!menu) return;
      if (!(target instanceof Node)) return;
      if (menu.contains(target)) return;
      if (target instanceof Element && target.closest(".working-overlay"))
        return;

      setOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [open]);

  function closeOnEscape(event: React.KeyboardEvent) {
    if (!open) return;
    if (event.key !== "Escape") return;

    // Esc closes only the menu; without this a <dialog> around it would close too.
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
  }

  return { menuRef, open, setOpen, closeOnEscape };
}
