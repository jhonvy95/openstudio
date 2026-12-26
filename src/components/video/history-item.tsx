import Link from "next/link";
import { DownloadIcon, HeartIcon, PlayIcon } from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Spinner } from "@/components/ui/spinner";
import type { Generation } from "@/lib/mock-data";

/** One row of the History list: the clip (or its render state) plus a meta column. */
export function HistoryItem({ generation }: { generation: Generation }) {
  return (
    <article className="flex shrink-0 gap-3.5">
      {generation.status === "generating" ? (
        <GeneratingCard progress={generation.progress ?? 0} />
      ) : (
        <ClipCard generation={generation} />
      )}
      <HistoryMeta generation={generation} />
    </article>
  );
}

function GeneratingCard({ progress }: { progress: number }) {
  return (
    <div className="flex h-100 flex-1 flex-col items-center justify-center gap-3.5 rounded-xl border bg-surface">
      <Spinner className="size-7 text-primary" />
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h3 className="font-heading text-lg font-extrabold uppercase">
          Generating your video
        </h3>
        <p className="text-sm text-muted-foreground">
          Usually takes 1–2 minutes. You can keep creating.
        </p>
      </div>
      <div className="flex items-center gap-3.5">
        <Progress value={progress} aria-label="Generation progress" className="w-60" />
        <span className="font-mono text-sm font-medium">{progress}%</span>
      </div>
      <Button variant="ghost">Cancel</Button>
    </div>
  );
}

function ClipCard({ generation }: { generation: Generation }) {
  return (
    <MediaFrame gradient={generation.gradient} className="flex h-100 flex-1 flex-col p-3">
      <div className="flex justify-end gap-1.5">
        <Button size="icon-sm" variant="secondary" aria-label="Add to favorites" className="bg-background/55 backdrop-blur">
          <HeartIcon />
        </Button>
        <Button size="icon-sm" variant="secondary" aria-label="Download" className="bg-background/55 backdrop-blur">
          <DownloadIcon />
        </Button>
      </div>
      <Link
        href={`/video/history/${generation.id}`}
        aria-label="Open video"
        className="absolute inset-0 m-auto flex size-11 items-center justify-center rounded-full bg-background/55 text-white backdrop-blur outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <PlayIcon className="size-4 fill-current" />
      </Link>
    </MediaFrame>
  );
}

function HistoryMeta({ generation }: { generation: Generation }) {
  const isGenerating = generation.status === "generating";
  return (
    <div className="flex w-38 shrink-0 flex-col justify-between py-1">
      <div className="flex flex-col gap-2">
        {isGenerating && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <span className="size-1.5 rounded-full bg-primary" />
            In progress
          </span>
        )}
        <span className="text-sm font-semibold">{generation.model}</span>
        <div className="flex flex-wrap gap-1">
          <Badge variant="secondary">{generation.resolution}</Badge>
          <Badge variant="secondary">{generation.duration}</Badge>
          <Badge variant="secondary">{generation.ratio}</Badge>
        </div>
        {!isGenerating && (
          <span className="text-xs text-muted-foreground">{generation.createdAt}</span>
        )}
      </div>
      {isGenerating && (
        <span className="text-xs text-muted-foreground">{generation.createdAt}</span>
      )}
    </div>
  );
}
