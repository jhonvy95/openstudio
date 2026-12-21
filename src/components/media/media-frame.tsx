import { cn } from "@/lib/utils";

/**
 * Placeholder for a video or image frame. The gradient stands in for real
 * footage until generation is wired up.
 */
export function MediaFrame({
  gradient,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { gradient: string }) {
  return (
    <div
      data-slot="media-frame"
      className={cn("relative overflow-hidden rounded-xl bg-surface", className)}
      style={{ backgroundImage: gradient }}
      {...props}
    >
      {children}
    </div>
  );
}
