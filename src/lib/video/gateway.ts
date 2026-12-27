import "server-only";

import { createGateway, RetryError } from "ai";

import { videoModel } from "@/lib/video/model";

/**
 * Authenticates with AI_GATEWAY_API_KEY, or with the OIDC token on Vercel.
 * AI_GATEWAY_BASE_URL is optional and only useful to point at a local stub.
 */
const gateway = createGateway({
  baseURL: process.env.AI_GATEWAY_BASE_URL || undefined,
});

export const seedance = gateway.video(videoModel.id);

/** Logs the real failure and returns one that is safe to show in the UI. */
export function toErrorResponse(error: unknown) {
  console.error("[video]", error);

  const cause = RetryError.isInstance(error) ? error.lastError : error;
  const upstream =
    typeof cause === "object" && cause !== null && "statusCode" in cause
      ? cause.statusCode
      : undefined;

  switch (upstream) {
    case 400:
    case 422:
      return errorResponse(400, "Seedance rejected this request. Check the prompt and frames.");
    case 401:
      return errorResponse(503, "AI Gateway isn't configured. Set AI_GATEWAY_API_KEY and restart the server.");
    case 402:
      return errorResponse(503, "Not enough AI Gateway credit. Video generation needs a balance of at least $10.");
    case 403:
      return errorResponse(503, "This AI Gateway account can't use Seedance 2.5.");
    case 404:
      return errorResponse(404, "AI Gateway can't find this model or generation.");
    case 429:
      return errorResponse(429, "Too many requests right now. Try again in a moment.");
    default:
      return errorResponse(502, "The video service didn't respond. Try again.");
  }
}

export function errorResponse(status: number, error: string) {
  return Response.json({ error }, { status });
}
