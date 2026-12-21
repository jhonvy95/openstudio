import Link from "next/link";
import {
  AudioLinesIcon,
  ChevronRightIcon,
  ImageIcon,
  ScissorsIcon,
  VideoIcon,
} from "lucide-react";

import { FeatureCard } from "@/components/explore/feature-card";
import { ToolCard } from "@/components/explore/tool-card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { PresetTile } from "@/components/video/preset-tile";
import { featured, getPreset, trendingPresetIds } from "@/lib/mock-data";

const tools = [
  { title: "Create Video", description: "Turn a prompt or image into video", icon: VideoIcon, href: "/video", isNew: true },
  { title: "Edit Video", description: "Restyle, extend or swap elements", icon: ScissorsIcon, href: "/video" },
  { title: "Image", description: "Generate stills to use as frames", icon: ImageIcon, href: "/image" },
  { title: "Audio", description: "Add voice, music and sound effects", icon: AudioLinesIcon, href: "/audio" },
];

export default function ExplorePage() {
  const trending = trendingPresetIds.flatMap((id) => getPreset(id) ?? []);

  return (
    <ScrollArea className="min-h-0 flex-1">
      <main className="flex flex-col gap-7 px-5 pt-2 pb-8">
        <section aria-label="Featured" className="flex gap-4">
          {featured.map((item) => (
            <FeatureCard key={item.title} {...item} />
          ))}
        </section>

        <section aria-label="Tools" className="flex gap-3">
          {tools.map((tool) => (
            <ToolCard key={tool.title} {...tool} />
          ))}
        </section>

        <section aria-labelledby="trending-heading" className="flex flex-col gap-3.5">
          <div className="flex items-center justify-between">
            <h2 id="trending-heading" className="font-heading text-lg font-extrabold uppercase">
              Trending presets
            </h2>
            <Button variant="ghost" nativeButton={false} render={<Link href="/video/presets" />}>
              View all
              <ChevronRightIcon data-icon="inline-end" />
            </Button>
          </div>
          <div className="flex gap-3">
            {trending.map((preset) => (
              <PresetTile
                key={preset.id}
                preset={preset}
                href="/video/presets"
                className="h-72.5 flex-1"
              />
            ))}
          </div>
        </section>
      </main>
    </ScrollArea>
  );
}
