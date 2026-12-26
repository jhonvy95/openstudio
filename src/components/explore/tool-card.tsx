import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

/** Shortcut into one of the creation tools (Video, Edit, Image, Audio). */
export function ToolCard({
  title,
  description,
  icon: Icon,
  href,
  isNew = false,
}: {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  isNew?: boolean;
}) {
  return (
    <Link href={href} className="flex-1 rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
      <Card
        size="sm"
        className={cn(
          "h-23 justify-between transition-colors hover:bg-raised",
          isNew && "ring-primary/45"
        )}
      >
        <CardHeader className="flex items-center justify-between">
          <Icon aria-hidden className={cn("size-4.5", isNew && "text-primary")} />
          {isNew && <Badge>New</Badge>}
        </CardHeader>
        <CardHeader className="gap-0.5">
          <CardTitle className="text-sm">{title}</CardTitle>
          <CardDescription className="text-xs">{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
