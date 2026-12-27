import Link from "next/link";
import { BookOpenIcon, FolderIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

const views = [
  { id: "history", href: "/video/history", label: "History", icon: FolderIcon },
  { id: "guide", href: "/video", label: "How it works", icon: BookOpenIcon },
] as const;

/** Top row of the Video workspace: History / How it works, plus optional controls. */
export function WorkspaceToolbar({
  active,
  children,
}: {
  active: (typeof views)[number]["id"];
  children?: React.ReactNode;
}) {
  return (
    <div className="flex h-8 shrink-0 items-center justify-between gap-4">
      <nav aria-label="Workspace views" className="flex items-center gap-1">
        {views.map((view) => {
          const isActive = view.id === active;
          const Icon = view.icon;
          return (
            <Button
              key={view.href}
              size="sm"
              variant={isActive ? "secondary" : "ghost"}
              aria-current={isActive ? "page" : undefined}
              nativeButton={false}
              render={<Link href={view.href} />}
              className={isActive ? undefined : "text-muted-foreground"}
            >
              <Icon data-icon="inline-start" />
              {view.label}
            </Button>
          );
        })}
      </nav>
      {children}
    </div>
  );
}
