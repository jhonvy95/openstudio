import type { Resolution, VideoRequest } from "@/lib/video/model";

/** Seedance 2.5 always renders at 24 fps, plus one closing frame. */
const framesPerSecond = 24;

/**
 * Output pixels per frame and USD per million tokens, from the `pricing` block
 * of https://ai-gateway.vercel.sh/v1/models. Update both if Vercel changes them.
 * Every aspect ratio of a tier renders within 5% of the 16:9 pixel count.
 */
const tiers: Record<Resolution, { pixels: number; usdPerMillionTokens: number }> = {
  "480p": { pixels: 854 * 480, usdPerMillionTokens: 10.7 },
  "720p": { pixels: 1280 * 720, usdPerMillionTokens: 10.7 },
  "1080p": { pixels: 1920 * 1080, usdPerMillionTokens: 11.7 },
  "4k": { pixels: 3840 * 2160, usdPerMillionTokens: 4.7 },
};

/** Estimated cost in USD. The Gateway only reports the real one after billing. */
export function estimatePrice({
  resolution,
  duration,
}: Pick<VideoRequest, "resolution" | "duration">) {
  const { pixels, usdPerMillionTokens } = tiers[resolution];
  const tokens = (pixels * (duration * framesPerSecond + 1)) / 1024;
  return (tokens * usdPerMillionTokens) / 1_000_000;
}
