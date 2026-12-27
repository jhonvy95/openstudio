import { z } from "zod";

/**
 * Seedance 2.5 as exposed by Vercel AI Gateway. Limits come from the
 * `video_capabilities` block of https://ai-gateway.vercel.sh/v1/models.
 * Safe to import from both client and server code.
 */
export const videoModel = {
  id: "bytedance/seedance-2.5",
  name: "Seedance 2.5",
} as const;

export const aspectRatios = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"] as const;
export const resolutions = ["480p", "720p", "1080p", "4k"] as const;
export const minDuration = 4;
export const maxDuration = 30;
/** Durations offered in the UI; the model accepts any whole second in range. */
export const durationOptions = [4, 5, 6, 8, 10, 12, 15, 20, 25, 30] as const;
export const maxPromptLength = 4000;

export type AspectRatio = (typeof aspectRatios)[number];
export type Resolution = (typeof resolutions)[number];

/** Seedance only accepts frames as public URLs, never as uploaded bytes. */
export const frameUrlSchema = z
  .url({ protocol: /^https$/, error: "Use a public https:// image URL." })
  .max(2048);

export const videoRequestSchema = z
  .object({
    prompt: z
      .string()
      .trim()
      .min(1, "Describe the video you want to create.")
      .max(maxPromptLength, `Keep the prompt under ${maxPromptLength} characters.`),
    presetId: z.string().max(64),
    aspectRatio: z.enum(aspectRatios),
    resolution: z.enum(resolutions),
    duration: z.int().min(minDuration).max(maxDuration),
    generateAudio: z.boolean(),
    startFrameUrl: frameUrlSchema.optional(),
    endFrameUrl: frameUrlSchema.optional(),
  })
  .refine((value) => !value.endFrameUrl || value.startFrameUrl, {
    error: "Add a start frame to use an end frame.",
    path: ["endFrameUrl"],
  });

export type VideoRequest = z.infer<typeof videoRequestSchema>;
