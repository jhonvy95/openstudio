"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AtSignIcon,
  ClockIcon,
  HexagonIcon,
  PencilIcon,
  RectangleHorizontalIcon,
  SparklesIcon,
  TriangleAlertIcon,
  Volume2Icon,
  VolumeXIcon,
} from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Spinner } from "@/components/ui/spinner";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Toggle } from "@/components/ui/toggle";
import { FrameSlot } from "@/components/video/frame-slot";
import { SettingMenu } from "@/components/video/setting-menu";
import { useVideoStudio } from "@/components/video/studio-provider";
import { getPreset } from "@/lib/mock-data";
import {
  aspectRatios,
  durationOptions,
  maxPromptLength,
  resolutions,
  videoModel,
  videoRequestSchema,
} from "@/lib/video/model";
import { formatPrice } from "@/lib/video/format";
import { estimatePrice } from "@/lib/video/price";

const presetCover =
  "linear-gradient(120deg, #1A1614 0%, #4A3428 55%, #8A6A50 100%)";

/**
 * Left column shared by every Video screen (Create, Preset Picker, History).
 * Generate starts a Seedance render and moves on to History.
 */
export function ComposePanel() {
  const router = useRouter();
  const { draft, updateDraft, generate } = useVideoStudio();
  const [error, setError] = useState<string>();
  const [isStarting, setIsStarting] = useState(false);
  const preset = getPreset(draft.presetId);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (isStarting) return;

    const parsed = videoRequestSchema.safeParse(draft);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }

    setError(undefined);
    setIsStarting(true);
    try {
      await generate(parsed.data);
      router.push("/video/history");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Something went wrong. Try again.");
    } finally {
      setIsStarting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Compose video"
      className="flex w-85 shrink-0 flex-col gap-2.5"
    >
      <Tabs defaultValue="create">
        <TabsList variant="line" className="w-full justify-start border-b">
          <TabsTrigger value="create" className="flex-none">
            Create Video
          </TabsTrigger>
          <TabsTrigger value="edit" disabled className="flex-none">
            Edit Video
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Active preset */}
      <MediaFrame
        gradient={draft.presetId === "general" || !preset ? presetCover : preset.gradient}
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
            {preset?.name}
          </span>
          <span className="text-xs text-white/80">{videoModel.name}</span>
        </div>
      </MediaFrame>

      {/* Start / end frames */}
      <div className="flex gap-2">
        <FrameSlot
          label="Start frame"
          url={draft.startFrameUrl}
          onChange={(startFrameUrl) =>
            updateDraft(
              startFrameUrl ? { startFrameUrl } : { startFrameUrl, endFrameUrl: undefined }
            )
          }
        />
        <FrameSlot
          label="End frame"
          url={draft.endFrameUrl}
          onChange={(endFrameUrl) => updateDraft({ endFrameUrl })}
          disabled={!draft.startFrameUrl}
        />
      </div>

      {/* Prompt */}
      <InputGroup className="min-h-0 flex-1 rounded-[10px] border-transparent bg-surface dark:bg-surface">
        <InputGroupAddon align="block-start">
          <span className="text-xs font-medium text-muted-foreground">Prompt</span>
        </InputGroupAddon>
        <InputGroupTextarea
          aria-label="Prompt"
          value={draft.prompt}
          onChange={(event) => updateDraft({ prompt: event.target.value })}
          maxLength={maxPromptLength}
          placeholder="Describe your video, like “A woman walking through a neon-lit city”"
          className="flex-1 resize-none"
        />
        <InputGroupAddon align="block-end" className="gap-1.5">
          <Toggle size="sm" variant="outline" disabled aria-label="Enhance prompt (coming soon)">
            <SparklesIcon data-icon="inline-start" className="text-primary" />
            Enhance
          </Toggle>
          <Toggle
            size="sm"
            variant="outline"
            aria-label="Generate sound"
            pressed={draft.generateAudio}
            onPressedChange={(generateAudio) => updateDraft({ generateAudio })}
          >
            {draft.generateAudio ? (
              <Volume2Icon data-icon="inline-start" />
            ) : (
              <VolumeXIcon data-icon="inline-start" />
            )}
            {draft.generateAudio ? "On" : "Off"}
          </Toggle>
          <Button size="sm" variant="outline" disabled aria-label="Elements (coming soon)">
            <AtSignIcon data-icon="inline-start" />
            Elements
          </Button>
        </InputGroupAddon>
      </InputGroup>

      {/* Model */}
      <div className="flex h-13 shrink-0 flex-col justify-center gap-0.5 rounded-[10px] bg-surface px-3">
        <span className="text-[11px] text-muted-foreground">Model</span>
        <span className="text-sm font-semibold">{videoModel.name}</span>
      </div>

      {/* Duration / ratio / quality */}
      <div className="flex gap-2">
        <SettingMenu
          icon={ClockIcon}
          name="Duration"
          value={draft.duration}
          options={durationOptions}
          onChange={(duration) => updateDraft({ duration })}
          format={(seconds) => `${seconds}s`}
        />
        <SettingMenu
          icon={RectangleHorizontalIcon}
          name="Aspect ratio"
          value={draft.aspectRatio}
          options={aspectRatios}
          onChange={(aspectRatio) => updateDraft({ aspectRatio })}
          overrideLabel={draft.startFrameUrl ? "Auto" : undefined}
        />
        <SettingMenu
          icon={HexagonIcon}
          name="Quality"
          value={draft.resolution}
          options={resolutions}
          onChange={(resolution) => updateDraft({ resolution })}
        />
      </div>

      {error && (
        <Alert variant="destructive">
          <TriangleAlertIcon />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={isStarting}
        className="h-12 rounded-[10px] text-sm font-bold"
      >
        {isStarting ? (
          <>
            Starting
            <Spinner data-icon="inline-end" />
          </>
        ) : (
          <>
            Generate
            <SparklesIcon />
            <span className="tabular-nums" title="Estimated cost">
              ~{formatPrice(estimatePrice(draft))}
            </span>
          </>
        )}
      </Button>
    </form>
  );
}
