import { experimental_startVideo as startVideo } from "ai";

import { getPreset } from "@/lib/mock-data";
import { errorResponse, seedance, toErrorResponse } from "@/lib/video/gateway";
import { videoRequestSchema, type Resolution } from "@/lib/video/model";

/** The Gateway takes the quality tier as pixels; aspectRatio sets the shape. */
const resolutionSizes: Record<Resolution, `${number}x${number}`> = {
  "480p": "854x480",
  "720p": "1280x720",
  "1080p": "1920x1080",
  "4k": "3840x2160",
};

/**
 * Starts a Seedance generation and returns its operation right away. Renders
 * take minutes, so the client polls /api/videos/status instead of waiting here.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = videoRequestSchema.safeParse(body);
  if (!parsed.success) {
    return errorResponse(400, parsed.error.issues[0].message);
  }

  const { prompt, presetId, aspectRatio, resolution, duration, generateAudio, startFrameUrl, endFrameUrl } =
    parsed.data;
  const preset = getPreset(presetId);
  if (!preset) return errorResponse(400, "Unknown preset.");

  try {
    const { operation } = await startVideo({
      model: seedance,
      prompt: preset.direction ? `${prompt}\n\nCamera and style: ${preset.direction}` : prompt,
      // With a start frame the clip inherits the shape of that image.
      aspectRatio: startFrameUrl ? "adaptive" : aspectRatio,
      resolution: resolutionSizes[resolution],
      duration,
      generateAudio,
      ...(startFrameUrl && {
        frameImages: [
          { image: startFrameUrl, frameType: "first_frame" as const },
          ...(endFrameUrl ? [{ image: endFrameUrl, frameType: "last_frame" as const }] : []),
        ],
      }),
    });

    return Response.json({ operation }, { status: 202 });
  } catch (error) {
    return toErrorResponse(error);
  }
}
