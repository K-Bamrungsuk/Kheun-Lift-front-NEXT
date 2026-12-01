"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { useMenu } from "@/components/ui/use-menu";
import { LogoutButton } from "@/features/auth/components/logout-button";

export function UserMenu({ profileImage }: { profileImage: string | null }) {
  const { menuRef, open, setOpen, closeOnEscape } = useMenu();

  return (
    <div ref={menuRef} className="relative shrink-0" onKeyDown={closeOnEscape}>
      <button
        type="button"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="block rounded-full"
      >
        <Avatar src={profileImage} alt="" className="size-11" />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-10 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-surface py-1 shadow-xl"
        >
          <Link
            href="/profile"
            role="menuitem"
            autoFocus
            onClick={() => setOpen(false)}
            className="flex min-h-11 w-full items-center px-4 text-sm transition-colors hover:bg-surface-high"
          >
            Profile
          </Link>
          <LogoutButton />
        </div>
      )}
    </div>
  );
}
