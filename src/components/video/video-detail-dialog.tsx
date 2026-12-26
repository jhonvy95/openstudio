"use client";

import { useRouter } from "next/navigation";
import {
  CopyIcon,
  DownloadIcon,
  HeartIcon,
  ImageIcon,
  MaximizeIcon,
  MoreHorizontalIcon,
  PauseIcon,
  RefreshCwIcon,
  Share2Icon,
  Volume2Icon,
  XIcon,
} from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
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
import { Slider } from "@/components/ui/slider";
import type { Generation } from "@/lib/mock-data";

/**
 * Full-screen detail view over the History screen. It is a route
 * (/video/history/[id]), so closing it navigates back to History.
 */
export function VideoDetailDialog({ generation }: { generation: Generation }) {
  const router = useRouter();

  const specs = [
    { label: "Model", value: generation.model },
    { label: "Preset", value: generation.preset },
    { label: "Duration", value: generation.duration },
    { label: "Resolution", value: `${generation.resolution} · ${generation.ratio}` },
    { label: "Created", value: generation.createdAt },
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
          <MediaFrame
            gradient={generation.gradient}
            className="flex aspect-video w-full max-w-[1010px] flex-col justify-end p-3.5"
          >
            <div className="flex items-center gap-3.5 text-white">
              <Button size="icon-xs" variant="ghost" aria-label="Pause" className="text-white hover:bg-white/10">
                <PauseIcon className="fill-current" />
              </Button>
              <span className="font-mono text-xs">0:03 / 0:07</span>
              <div className="min-w-0 flex-1">
                <Slider defaultValue={[42]} aria-label="Seek" />
              </div>
              <Button size="icon-xs" variant="ghost" aria-label="Mute" className="text-white hover:bg-white/10">
                <Volume2Icon />
              </Button>
              <Button size="icon-xs" variant="ghost" aria-label="Full screen" className="text-white hover:bg-white/10">
                <MaximizeIcon />
              </Button>
            </div>
          </MediaFrame>
        </div>

        {/* Side panel */}
        <aside className="flex w-85 shrink-0 flex-col gap-3 border-l bg-surface p-4">
          <div className="flex items-center justify-between pb-1">
            <div className="flex items-center gap-2.5">
              <Avatar>
                <AvatarFallback className="bg-linear-to-br from-[#ffb08a] to-primary text-xs font-semibold text-primary-foreground">
                  {generation.author.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <DialogTitle className="text-sm font-semibold">{generation.author}</DialogTitle>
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
              <Button size="xs" variant="ghost">
                <CopyIcon data-icon="inline-start" />
                Copy
              </Button>
            </div>
            <p className="text-sm leading-[19px]">{generation.prompt}</p>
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
              <Button size="lg" className="h-11 flex-1 font-bold">
                <RefreshCwIcon data-icon="inline-start" />
                Recreate
              </Button>
              <Button size="lg" variant="secondary" className="h-11 flex-1">
                <ImageIcon data-icon="inline-start" />
                Reference
              </Button>
            </div>
            <div className="flex gap-2">
              <Button size="lg" variant="secondary" className="h-11 flex-1">
                <DownloadIcon data-icon="inline-start" />
                Download
              </Button>
              <Button size="icon-lg" variant="secondary" aria-label="Add to favorites" className="size-11">
                <HeartIcon />
              </Button>
              <Button size="icon-lg" variant="secondary" aria-label="Share" className="size-11">
                <Share2Icon />
              </Button>
              <Button size="icon-lg" variant="secondary" aria-label="More actions" className="size-11">
                <MoreHorizontalIcon />
              </Button>
            </div>
          </div>
        </aside>
      </DialogContent>
    </Dialog>
  );
}
