"use client";

import { createContext, use, useCallback, useEffect, useMemo, useState } from "react";

import { GenerationPoller } from "@/components/video/generation-poller";
import { startGeneration } from "@/lib/video/api";
import {
  deleteGeneration,
  loadGenerations,
  saveGeneration,
  type StoredGeneration,
} from "@/lib/video/generation-store";
import type { VideoRequest } from "@/lib/video/model";

/** Generation plus an object URL for its clip, valid for this page load. */
export type Generation = StoredGeneration & { videoUrl?: string };

const initialDraft: VideoRequest = {
  prompt: "",
  presetId: "general",
  aspectRatio: "16:9",
  resolution: "720p",
  duration: 5,
  generateAudio: true,
};

type VideoStudio = {
  draft: VideoRequest;
  updateDraft: (patch: Partial<VideoRequest>) => void;
  generations: Generation[];
  isLoaded: boolean;
  generate: (request: VideoRequest) => Promise<void>;
  resume: (id: string) => void;
  remove: (id: string) => void;
};

const VideoStudioContext = createContext<VideoStudio | null>(null);

export function useVideoStudio() {
  const studio = use(VideoStudioContext);
  if (!studio) throw new Error("useVideoStudio must be used inside VideoStudioProvider.");
  return studio;
}

function withVideoUrl(generation: StoredGeneration): Generation {
  return generation.video
    ? { ...generation, videoUrl: URL.createObjectURL(generation.video) }
    : generation;
}

/** Storage can be full or blocked; the session still works from memory. */
function warnNotSaved(error: unknown) {
  console.warn("Couldn't update the saved History.", error);
}

/**
 * Holds the compose draft and the History list, and keeps polling unfinished
 * renders on every studio screen. History lives in this browser (IndexedDB).
 */
export function VideoStudioProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState(initialDraft);
  const [generations, setGenerations] = useState<Generation[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isCurrent = true;
    loadGenerations()
      .catch((error) => {
        console.warn("Couldn't read the saved History.", error);
        return [];
      })
      .then((stored) => {
        if (!isCurrent) return;
        setGenerations((current) => {
          const known = new Set(current.map((item) => item.id));
          return [...current, ...stored.filter((item) => !known.has(item.id)).map(withVideoUrl)];
        });
        setIsLoaded(true);
      });
    return () => {
      isCurrent = false;
    };
  }, []);

  const updateDraft = useCallback((patch: Partial<VideoRequest>) => {
    setDraft((current) => ({ ...current, ...patch }));
  }, []);

  const generate = useCallback(async (request: VideoRequest) => {
    const operation = await startGeneration(request);
    const generation: StoredGeneration = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      request,
      operation,
      status: "generating",
    };
    setGenerations((current) => [generation, ...current]);
    await saveGeneration(generation).catch(warnNotSaved);
  }, []);

  const settle = useCallback(
    (generation: Generation, patch: Partial<StoredGeneration>) => {
      const next: Generation = { ...generation, ...patch };
      delete next.videoUrl;
      const shown = withVideoUrl(next);
      setGenerations((current) => current.map((item) => (item.id === next.id ? shown : item)));
      saveGeneration(next).catch(warnNotSaved);
    },
    []
  );

  const resume = useCallback(
    (id: string) => {
      const generation = generations.find((item) => item.id === id);
      if (generation) settle(generation, { status: "generating", error: undefined });
    },
    [generations, settle]
  );

  const remove = useCallback((id: string) => {
    setGenerations((current) => current.filter((item) => item.id !== id));
    deleteGeneration(id).catch(warnNotSaved);
  }, []);

  const studio = useMemo(
    () => ({ draft, updateDraft, generations, isLoaded, generate, resume, remove }),
    [draft, updateDraft, generations, isLoaded, generate, resume, remove]
  );

  return (
    <VideoStudioContext value={studio}>
      {generations
        .filter((item) => item.status === "generating")
        .map((item) => (
          <GenerationPoller key={item.id} generation={item} onSettled={settle} />
        ))}
      {children}
    </VideoStudioContext>
  );
}
