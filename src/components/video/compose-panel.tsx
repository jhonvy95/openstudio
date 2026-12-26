"use client";

import Link from "next/link";
import {
  AtSignIcon,
  ChevronRightIcon,
  ClockIcon,
  HexagonIcon,
  ImageIcon,
  PencilIcon,
  RectangleHorizontalIcon,
  SparklesIcon,
  Volume2Icon,
} from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";

const presetCover =
  "linear-gradient(120deg, #1A1614 0%, #4A3428 55%, #8A6A50 100%)";

/**
 * Left column shared by every Video screen (Create, Preset Picker, History).
 * UI only: no state is submitted anywhere yet.
 */
export function ComposePanel({ prompt }: { prompt?: string }) {
  return (
    <aside
      aria-label="Compose video"
      className="flex w-85 shrink-0 flex-col gap-2.5"
    >
      <Tabs defaultValue="create">
        <TabsList variant="line" className="w-full justify-start border-b">
          <TabsTrigger value="create" className="flex-none">
            Create Video
          </TabsTrigger>
          <TabsTrigger value="edit" className="flex-none">
            Edit Video
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Active preset */}
      <MediaFrame
        gradient={presetCover}
        className="flex h-28 shrink-0 flex-col justify-between rounded-[10px] p-3"
      >
        <Button
          size="sm"
          variant="secondary"
          className="self-end bg-background/60 backdrop-blur"
          nativeButton={false}
          render={<Link href="/video/presets" />}
        >
          <PencilIcon data-icon="inline-start" />
          Change
        </Button>
        <div className="flex flex-col gap-0.5">
          <span className="font-heading text-lg font-extrabold uppercase text-primary">
            General
          </span>
          <span className="text-xs text-white/80">Aurora 2.0</span>
        </div>
      </MediaFrame>

      {/* Start / end frames */}
      <div className="flex gap-2">
        <FrameSlot label="Start frame" />
        <FrameSlot label="End frame" />
      </div>

      {/* Prompt */}
      <InputGroup className="min-h-0 flex-1 rounded-[10px] border-transparent bg-surface dark:bg-surface">
        <InputGroupAddon align="block-start">
          <span className="text-xs font-medium text-muted-foreground">Prompt</span>
        </InputGroupAddon>
        <InputGroupTextarea
          aria-label="Prompt"
          defaultValue={prompt}
          placeholder="Describe your video, like “A woman walking through a neon-lit city”. Add elements using @"
          className="flex-1 resize-none"
        />
        <InputGroupAddon align="block-end" className="gap-1.5">
          <Toggle size="sm" variant="outline" defaultPressed aria-label="Enhance prompt">
            <SparklesIcon data-icon="inline-start" className="text-primary" />
            Enhance on
          </Toggle>
          <Toggle size="sm" variant="outline" defaultPressed aria-label="Sound">
            <Volume2Icon data-icon="inline-start" />
            On
          </Toggle>
          <Button size="sm" variant="outline">
            <AtSignIcon data-icon="inline-start" />
            Elements
          </Button>
        </InputGroupAddon>
      </InputGroup>

      {/* Model */}
      <Button
        variant="secondary"
        className="h-13 justify-between rounded-[10px] bg-surface px-3"
      >
        <span className="flex flex-col items-start gap-0.5">
          <span className="text-[11px] font-normal text-muted-foreground">Model</span>
          <span className="font-semibold">Aurora 2.0</span>
        </span>
        <ChevronRightIcon data-icon="inline-end" className="text-muted-foreground" />
      </Button>

      {/* Duration / ratio / quality */}
      <div className="flex gap-2">
        <SettingButton icon={ClockIcon} label="8s" name="Duration" />
        <SettingButton icon={RectangleHorizontalIcon} label="16:9" name="Aspect ratio" />
        <SettingButton icon={HexagonIcon} label="1080p" name="Quality" />
      </div>

      <Button size="lg" className="h-12 rounded-[10px] text-sm font-bold">
        Generate
        <SparklesIcon data-icon="inline-end" />
        <span className="font-mono">30</span>
      </Button>
    </aside>
  );
}

function FrameSlot({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="relative flex h-23 flex-1 flex-col items-center justify-center gap-2 rounded-[10px] bg-surface text-xs font-medium transition-colors outline-none hover:bg-raised focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <span className="absolute top-1.5 right-2 text-[10px] font-normal text-muted-foreground">
        Optional
      </span>
      <ImageIcon className="size-4.5 text-muted-foreground" />
      {label}
    </button>
  );
}

function SettingButton({
  icon: Icon,
  label,
  name,
}: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  name: string;
}) {
  return (
    <Button
      variant="secondary"
      aria-label={`${name}: ${label}`}
      className="h-9.5 flex-1 justify-start bg-surface text-xs font-semibold"
    >
      <Icon data-icon="inline-start" />
      {label}
    </Button>
  );
}
