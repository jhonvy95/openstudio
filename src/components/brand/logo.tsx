import Link from "next/link";

import { cn } from "@/lib/utils";

/** Placeholder OpenStudio mark: a lens ring on a silver tile. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-7 items-center justify-center rounded-lg bg-foreground",
        className
      )}
    >
      <svg viewBox="0 0 16 16" fill="none" className="size-4">
        <circle cx="8" cy="8" r="6" stroke="var(--background)" strokeWidth="2" />
        <circle cx="8" cy="8" r="2.2" fill="var(--background)" />
      </svg>
    </span>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="OpenStudio home">
      <LogoMark />
      <span className="font-heading text-base font-bold tracking-tight">
        OpenStudio
      </span>
    </Link>
  );
}
