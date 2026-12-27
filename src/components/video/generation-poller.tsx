"use client";

import { useEffect } from "react";

import { checkGeneration, VideoApiError } from "@/lib/video/api";
import type { StoredGeneration } from "@/lib/video/generation-store";

const POLL_INTERVAL_MS = 5_000;
const GIVE_UP_AFTER_MS = 30 * 60_000;

/**
 * Follows one render until it ends. Renders nothing. A failed check is retried,
 * since the render goes on (and is billed) whether or not we can reach it.
 */
export function GenerationPoller({
  generation,
  onSettled,
}: {
  generation: StoredGeneration;
  onSettled: (generation: StoredGeneration, patch: Partial<StoredGeneration>) => void;
}) {
  useEffect(() => {
    const controller = new AbortController();
    const giveUpAt = Date.now() + GIVE_UP_AFTER_MS;
    let timer: ReturnType<typeof setTimeout> | undefined;

    async function check() {
      let lastError = "This is taking longer than expected.";
      try {
        const result = await checkGeneration(generation.operation, controller.signal);
        if (controller.signal.aborted) return;
        if (result.status === "done") {
          onSettled(generation, { status: "done", video: result.video });
          return;
        }
        if (result.status === "error") {
          onSettled(generation, { status: "error", error: result.error, canResume: false });
          return;
        }
      } catch (error) {
        if (controller.signal.aborted) return;
        if (error instanceof VideoApiError) {
          if (error.isFinal) {
            onSettled(generation, { status: "error", error: error.message, canResume: false });
            return;
          }
          lastError = error.message;
        }
      }

      if (Date.now() >= giveUpAt) {
        onSettled(generation, { status: "error", error: lastError, canResume: true });
        return;
      }
      timer = setTimeout(check, POLL_INTERVAL_MS);
    }

    void check();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [generation, onSettled]);

  return null;
}
