"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DownloadIcon, PlayIcon, TriangleAlertIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useVideoStudio, type Generation } from "@/components/video/studio-provider";
import { formatCreatedAt, formatElapsed } from "@/lib/video/format";
import { videoModel } from "@/lib/video/model";

/** One row of the History list: the clip (or its render state) plus a meta column. */
export function HistoryItem({ generation }: { generation: Generation }) {
  return (
    <article className="flex shrink-0 gap-3.5">
      {generation.status === "generating" && <GeneratingCard createdAt={generation.createdAt} />}
      {generation.status === "error" && <FailedCard generation={generation} />}
      {generation.status === "done" && <ClipCard generation={generation} />}
      <HistoryMeta generation={generation} />
    </article>
  );
}

/** AI Gateway reports no percentage, so this shows elapsed time instead. */
function GeneratingCard({ createdAt }: { createdAt: number }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex h-100 flex-1 flex-col items-center justify-center gap-3.5 rounded-xl border bg-surface">
      <Spinner className="size-7 text-primary" />
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h3 className="font-heading text-lg font-extrabold uppercase">
          Generating your video
        </h3>
        <p className="text-sm text-muted-foreground">
          This can take several minutes. You can keep creating.
        </p>
      </div>
      <span className="font-mono text-sm font-medium" aria-label="Elapsed time">
        {formatElapsed(now - createdAt)}
      </span>
    </div>
  );
}

function FailedCard({ generation }: { generation: Generation }) {
  const router = useRouter();
  const { resume, remove, updateDraft } = useVideoStudio();

  return (
    <div className="flex h-100 flex-1 flex-col items-center justify-center gap-3.5 rounded-xl border bg-surface p-6">
      <TriangleAlertIcon aria-hidden className="size-7 text-destructive" />
      <div className="flex max-w-md flex-col items-center gap-1.5 text-center">
        <h3 className="font-heading text-lg font-extrabold uppercase">
          {generation.canResume ? "Lost track of this video" : "Generation failed"}
        </h3>
        <p className="text-sm break-words text-muted-foreground">{generation.error}</p>
      </div>
      <div className="flex gap-2">
        {generation.canResume ? (
          <Button variant="secondary" onClick={() => resume(generation.id)}>
            Check again
          </Button>
        ) : (
          <Button
            variant="secondary"
            onClick={() => {
              updateDraft({
                startFrameUrl: undefined,
                endFrameUrl: undefined,
                ...generation.request,
              });
              router.push("/video");
            }}
          >
            Edit and retry
          </Button>
        )}
        <Button variant="ghost" onClick={() => remove(generation.id)}>
          Remove
        </Button>
      </div>
    </div>
  );
}

function ClipCard({ generation }: { generation: Generation }) {
  return (
    <div className="relative h-100 flex-1 overflow-hidden rounded-xl bg-black">
      <video
        src={generation.videoUrl}
        muted
        playsInline
        preload="metadata"
        aria-hidden
        className="size-full object-contain"
      />
      <Button
        size="icon-sm"
        variant="secondary"
        aria-label="Download"
        nativeButton={false}
        render={<a href={generation.videoUrl} download={`openstudio-${generation.id}.mp4`} />}
        className="absolute top-3 right-3 bg-background/55 backdrop-blur"
      >
        <DownloadIcon />
      </Button>
      <Link
        href={`/video/history/${generation.id}`}
        aria-label="Open video"
        className="absolute inset-0 m-auto flex size-11 items-center justify-center rounded-full bg-background/55 text-white backdrop-blur outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <PlayIcon className="size-4 fill-current" />
      </Link>
    </div>
  );
}

function HistoryMeta({ generation }: { generation: Generation }) {
  const { request } = generation;
  return (
    <div className="flex w-38 shrink-0 flex-col gap-2 py-1">
      {generation.status === "generating" && (
        <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
          <span className="size-1.5 rounded-full bg-primary" />
          In progress
        </span>
      )}
      <span className="text-sm font-semibold">{videoModel.name}</span>
      <div className="flex flex-wrap gap-1">
        <Badge variant="secondary">{request.resolution}</Badge>
        <Badge variant="secondary">{request.duration}s</Badge>
        <Badge variant="secondary">{request.startFrameUrl ? "Auto" : request.aspectRatio}</Badge>
      </div>
      <p className="line-clamp-4 text-xs text-muted-foreground">{request.prompt}</p>
      <span className="text-xs text-muted-foreground">{formatCreatedAt(generation.createdAt)}</span>
    </div>
  );
}
