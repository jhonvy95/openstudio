import { LayoutGridIcon, ListIcon, Maximize2Icon } from "lucide-react";

import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { HistoryItem } from "@/components/video/history-item";
import { WorkspaceToolbar } from "@/components/video/workspace-toolbar";
import { generations } from "@/lib/mock-data";

/** History stage. Shared by /video/history and the detail route behind its dialog. */
export function HistoryView() {
  return (
    <>
      <WorkspaceToolbar>
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-2.5">
            <Maximize2Icon aria-hidden className="size-3.5 text-muted-foreground" />
            <div className="w-22 shrink-0">
              <Slider defaultValue={[85]} aria-label="Thumbnail size" />
            </div>
          </div>
          <ToggleGroup defaultValue={["list"]} size="sm" aria-label="Layout">
            <ToggleGroupItem value="list" aria-label="List view">
              <ListIcon data-icon="inline-start" />
              List
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" aria-label="Grid view">
              <LayoutGridIcon data-icon="inline-start" />
              Grid
            </ToggleGroupItem>
          </ToggleGroup>
        </div>
      </WorkspaceToolbar>
      <ScrollArea className="min-h-0 flex-1">
        <div className="flex flex-col gap-3.5">
          {generations.map((generation) => (
            <HistoryItem key={generation.id} generation={generation} />
          ))}
        </div>
      </ScrollArea>
    </>
  );
}
