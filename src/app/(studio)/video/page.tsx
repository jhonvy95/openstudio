import { ImageIcon, PlayIcon } from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
import { WorkspaceToolbar } from "@/components/video/workspace-toolbar";

const steps = [
  {
    title: "Add image",
    description: "Link a start frame to animate, or skip it and just write a prompt",
    visual: <UploadVisual />,
  },
  {
    title: "Choose preset",
    description: "Pick a preset to control how the camera moves",
    visual: <PresetVisual />,
  },
  {
    title: "Get video",
    description: "Hit Generate and your clip lands in History",
    visual: <ResultVisual />,
  },
];

/** Video — Create: empty stage that explains the three-step flow. */
export default function VideoCreatePage() {
  return (
    <>
      <WorkspaceToolbar active="guide" />
      <section className="flex flex-1 flex-col justify-center gap-7 px-9">
        <div className="flex flex-col gap-2.5">
          <h1 className="font-heading text-[40px] leading-[42px] font-extrabold uppercase">
            Make videos in one click
          </h1>
          <p className="text-sm text-muted-foreground">
            250+ presets for camera control, framing and visual effects — or pick
            General for full manual control.
          </p>
        </div>
        <ol className="flex gap-3.5">
          {steps.map((step) => (
            <li key={step.title} className="flex flex-1 flex-col gap-3">
              <div className="relative flex h-52.5 items-center justify-center overflow-hidden rounded-xl border bg-surface">
                {step.visual}
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-heading text-sm font-extrabold uppercase">{step.title}</h2>
                <p className="text-xs text-muted-foreground">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

function UploadVisual() {
  return (
    <>
      <div className="flex flex-col items-center gap-2 text-center">
        <ImageIcon aria-hidden className="size-5.5" />
        <span className="font-heading text-[13px] font-extrabold uppercase">Start frame</span>
        <span className="text-xs text-muted-foreground">from a public image link</span>
      </div>
      <div
        aria-hidden
        className="absolute -bottom-4.5 left-3.5 h-16 w-21.5 -rotate-8 rounded-lg bg-linear-135 from-[#6a3fa0] to-[#ff5b7a]"
      />
    </>
  );
}

function PresetVisual() {
  return (
    <div aria-hidden className="flex items-center gap-2">
      <div className="h-32.5 w-11 rounded-lg bg-raised" />
      <MediaFrame
        gradient="linear-gradient(180deg, #CFE3D2 0%, #4F8A62 60%, #0E1E14 100%)"
        className="h-40 w-26 rounded-[10px] ring-2 ring-primary"
      />
      <div className="h-32.5 w-11 rounded-lg bg-raised" />
    </div>
  );
}

function ResultVisual() {
  return (
    <MediaFrame
      aria-hidden
      gradient="linear-gradient(120deg, #3A1A6A 0%, #D0405A 55%, #F0A03A 100%)"
      className="flex h-35 w-52.5 items-center justify-center rounded-[10px] ring-2 ring-white"
    >
      <span className="flex size-8.5 items-center justify-center rounded-full bg-background/60 text-white">
        <PlayIcon className="size-3.5 fill-current" />
      </span>
    </MediaFrame>
  );
}
