"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { useMenu } from "@/hooks/use-menu";
import { LogoutButton } from "@/features/auth/components/logout-button";

export function UserMenu({
  profileImage,
  links,
}: {
  profileImage: string | null;
  links: { name: string; href: string; className?: string }[];
}) {
  const { menuRef, open, setOpen, closeOnEscape } = useMenu();

  return (
    <div ref={menuRef} className="relative shrink-0" onKeyDown={closeOnEscape}>
      <button
        type="button"
        aria-label="Account menu"
        onClick={() => setOpen(!open)}
        className="block rounded-full"
      >
        <Avatar src={profileImage} alt="" className="size-11" />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-10 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-xl">
          {links.map(({ name, href, className = "" }, index) => (
            <Link
              key={href}
              href={href}
              autoFocus={index === 0}
              onClick={() => setOpen(false)}
              className={`flex min-h-11 w-full items-center rounded-lg px-3 text-sm transition-colors hover:bg-surface-high focus-visible:outline-offset-0 ${className}`}
            >
              {name}
            </Link>
          ))}
          <LogoutButton inMenu />
        </div>
      )}
    </div>
  );
}
