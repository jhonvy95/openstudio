import Link from "next/link";
import { SearchIcon, XIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PresetTile } from "@/components/video/preset-tile";
import { presets, videoModels } from "@/lib/mock-data";

/** Video — Preset Picker: replaces the stage while the compose panel stays put. */
export default function PresetPickerPage() {
  return (
    <>
      <div className="flex h-8 shrink-0 items-center justify-between gap-4">
        <Tabs defaultValue={videoModels[0].id}>
          <TabsList variant="line" aria-label="Model">
            {videoModels.map((model) => (
              <TabsTrigger key={model.id} value={model.id} className="px-2.5 text-xs">
                {model.name}
                {model.isNew && <Badge className="h-4 px-1 text-[9px]">New</Badge>}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <div className="flex items-center gap-2">
          <InputGroup className="w-50 border-transparent bg-surface">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput placeholder="Search presets" aria-label="Search presets" />
          </InputGroup>
          <Button
            size="icon-sm"
            variant="ghost"
            aria-label="Close preset picker"
            nativeButton={false}
            render={<Link href="/video" />}
          >
            <XIcon />
          </Button>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <ul className="grid grid-cols-5 gap-2.5">
          {presets.map((preset) => (
            <li key={preset.id}>
              <PresetTile
                preset={preset}
                selected={preset.id === "general"}
                href="/video"
                className="h-61.5"
              />
            </li>
          ))}
        </ul>
      </ScrollArea>
    </>
  );
}
