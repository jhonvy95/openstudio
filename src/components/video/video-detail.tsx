"use client";

import { use, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { useVideoStudio } from "@/components/video/studio-provider";
import { VideoDetailDialog } from "@/components/video/video-detail-dialog";

/** Opens a finished clip from this browser's History, or goes back to the list. */
export function VideoDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  // Next keeps visited routes mounted but hidden. Unmounting the dialog when
  // this isn't the current route stops playback and lets it open again later.
  const isCurrentRoute = usePathname() === `/video/history/${id}`;
  const { generations, isLoaded } = useVideoStudio();
  const generation = generations.find((item) => item.id === id && item.status === "done");
  const isMissing = isCurrentRoute && isLoaded && !generation;

  useEffect(() => {
    if (isMissing) router.replace("/video/history");
  }, [isMissing, router]);

  return generation && isCurrentRoute ? <VideoDetailDialog generation={generation} /> : null;
}
