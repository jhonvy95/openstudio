import Link from "next/link";

import { MediaFrame } from "@/components/media/media-frame";
import { Button } from "@/components/ui/button";

export function FeatureCard({
  title,
  description,
  gradient,
  href,
  cta,
}: {
  title: string;
  description: string;
  gradient: string;
  href: string;
  cta?: string;
}) {
  return (
    <article className="flex flex-1 flex-col gap-2.5">
      <MediaFrame gradient={gradient} className="flex h-62.5 items-end p-3.5">
        {cta && (
          <Button nativeButton={false} render={<Link href={href} />} className="font-bold">
            {cta}
          </Button>
        )}
      </MediaFrame>
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-sm font-extrabold uppercase">
          <Link href={href} className="hover:underline">
            {title}
          </Link>
        </h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </article>
  );
}
