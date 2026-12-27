import { experimental_getVideoStatus as getVideoStatus } from "ai";
import { z } from "zod";

import { errorResponse, seedance, toErrorResponse } from "@/lib/video/gateway";

/** Streaming a finished clip to the browser can outlast the default limit. */
export const maxDuration = 300;

const statusRequestSchema = z.object({ operation: z.json() });

/**
 * Checks one generation. While it renders (or if it failed) this answers with
 * JSON; once finished it answers with the video itself, because provider URLs
 * expire and the browser keeps its own copy.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = statusRequestSchema.safeParse(body);
  if (!parsed.success) return errorResponse(400, "Missing operation.");

  try {
    const result = await getVideoStatus(seedance, {
      operation: parsed.data.operation,
      abortSignal: request.signal,
    });

    if (result.status === "pending") return Response.json({ status: "pending" });
    if (result.status === "error") {
      console.error("[video] generation failed:", result.error);
      return Response.json({ status: "error", error: result.error });
    }

    const video = result.videos[0];
    switch (video?.type) {
      case "url": {
        const file = await fetch(video.url, { signal: request.signal, cache: "no-store" });
        if (!file.ok || !file.body) {
          throw new Error(`Downloading the finished video failed with ${file.status}.`);
        }
        return videoResponse(file.body, video.mediaType);
      }
      case "base64":
        return videoResponse(Buffer.from(video.data, "base64"), video.mediaType);
      case "binary":
        return videoResponse(new Uint8Array(video.data), video.mediaType);
      default:
        return Response.json({ status: "error", error: "Seedance returned no video." });
    }
  } catch (error) {
    if (request.signal.aborted) return new Response(null, { status: 499 });
    return toErrorResponse(error);
  }
}

function videoResponse(body: BodyInit, mediaType: string) {
  return new Response(body, {
    headers: {
      "Content-Type": mediaType.startsWith("video/") ? mediaType : "video/mp4",
      "Cache-Control": "no-store",
    },
  });
}
