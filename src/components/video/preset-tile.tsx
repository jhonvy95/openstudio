import Link from "next/link";

import { MediaFrame } from "@/components/media/media-frame";
import type { Preset } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

/** Tall preset card used on Explore (trending) and in the Preset Picker. */
export function PresetTile({
  preset,
  selected = false,
  href = "/video",
  className,
}: {
  preset: Preset;
  selected?: boolean;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "group/preset block rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <MediaFrame
        gradient={preset.gradient}
        className={cn(
          "flex h-full items-end p-3.5 ring-inset transition-[box-shadow,transform]",
          "after:absolute after:inset-x-0 after:bottom-0 after:h-1/2 after:bg-linear-to-t after:from-black/50 after:to-transparent",
          selected ? "ring-2 ring-primary" : "group-hover/preset:ring-2 group-hover/preset:ring-foreground/30"
        )}
      >
        <span
          className={cn(
            "relative z-10 font-heading text-sm font-extrabold uppercase",
            selected ? "text-primary" : "text-white"
          )}
        >
          {preset.name}
        </span>
      </MediaFrame>
    </Link>
  );
}
