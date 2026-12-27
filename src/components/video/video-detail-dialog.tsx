"use client";

import { useRouter } from "next/navigation";
import {
  CopyIcon,
  DownloadIcon,
  HeartIcon,
  ImageIcon,
  MoreHorizontalIcon,
  RefreshCwIcon,
  Share2Icon,
  XIcon,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { useVideoStudio, type Generation } from "@/components/video/studio-provider";
import { getPreset } from "@/lib/mock-data";
import { formatCreatedAt } from "@/lib/video/format";
import { videoModel } from "@/lib/video/model";

/**
 * Full-screen detail view over the History screen. It is a route
 * (/video/history/[id]), so closing it navigates back to History.
 */
export function VideoDetailDialog({ generation }: { generation: Generation }) {
  const router = useRouter();
  const { updateDraft } = useVideoStudio();
  const { request } = generation;

  const specs = [
    { label: "Model", value: videoModel.name },
    { label: "Preset", value: getPreset(request.presetId)?.name ?? "General" },
    { label: "Duration", value: `${request.duration}s` },
    {
      label: "Resolution",
      value: `${request.resolution} · ${request.startFrameUrl ? "Auto" : request.aspectRatio}`,
    },
    { label: "Created", value: formatCreatedAt(generation.createdAt) },
  ];

  return (
    <Dialog
      defaultOpen
      onOpenChange={(open) => {
        if (!open) router.push("/video/history");
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 gap-0 rounded-none bg-background/80 p-0 ring-0 sm:max-w-none"
      >
        {/* Player */}
        <div className="flex flex-1 items-center justify-center px-10">
          <video
            src={generation.videoUrl}
            controls
            autoPlay
            loop
            playsInline
            className="max-h-[85dvh] w-full max-w-[1010px] rounded-xl bg-black"
          />
        </div>

        {/* Side panel */}
        <aside className="flex w-85 shrink-0 flex-col gap-3 border-l bg-surface p-4">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2.5">
              <Avatar>
                <AvatarFallback className="bg-linear-to-br from-[#ffb08a] to-primary text-xs font-semibold text-primary-foreground">
                  JV
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <DialogTitle className="text-sm font-semibold">You</DialogTitle>
                <DialogDescription className="text-xs">Author</DialogDescription>
              </div>
            </div>
            <DialogClose render={<Button size="icon-sm" variant="ghost" aria-label="Close" />}>
              <XIcon />
            </DialogClose>
          </div>

          <section className="flex flex-col gap-2 rounded-[10px] bg-raised p-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[10px] font-semibold tracking-widest text-muted-foreground uppercase">
                Prompt
              </h3>
              <Button
                size="xs"
                variant="ghost"
                onClick={() => navigator.clipboard.writeText(request.prompt)}
              >
                <CopyIcon data-icon="inline-start" />
                Copy
              </Button>
            </div>
            <p className="max-h-60 overflow-y-auto text-sm leading-[19px] whitespace-pre-wrap">{request.prompt}</p>
          </section>

          <dl className="flex flex-col rounded-[10px] bg-raised px-3">
            {specs.map((spec, index) => (
              <div key={spec.label} className="flex flex-col">
                {index > 0 && <Separator />}
                <div className="flex justify-between py-2.75 text-xs">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-semibold">{spec.value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-auto flex flex-col gap-2">
            <div className="flex gap-2">
              <Button
                size="lg"
                className="h-11 flex-1 font-bold"
                onClick={() => {
                  updateDraft({ startFrameUrl: undefined, endFrameUrl: undefined, ...request });
                  router.push("/video");
                }}
              >
                <RefreshCwIcon data-icon="inline-start" />
                Recreate
              </Button>
              <Button size="lg" variant="secondary" disabled className="h-11 flex-1">
                <ImageIcon data-icon="inline-start" />
                Reference
              </Button>
            </div>
            <div className="flex gap-2">
              <Button
                size="lg"
                variant="secondary"
                className="h-11 flex-1"
                nativeButton={false}
                render={<a href={generation.videoUrl} download={`openstudio-${generation.id}.mp4`} />}
              >
                <DownloadIcon data-icon="inline-start" />
                Download
              </Button>
              <Button size="icon-lg" variant="secondary" disabled aria-label="Add to favorites" className="size-11">
                <HeartIcon />
              </Button>
              <Button size="icon-lg" variant="secondary" disabled aria-label="Share" className="size-11">
                <Share2Icon />
              </Button>
              <Button size="icon-lg" variant="secondary" disabled aria-label="More actions" className="size-11">
                <MoreHorizontalIcon />
              </Button>
            </div>
          </div>
        </aside>
      </DialogContent>
    </Dialog>
  );
}
