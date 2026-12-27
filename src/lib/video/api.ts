import type { VideoRequest } from "@/lib/video/model";

export type StatusResult =
  | { status: "pending" }
  | { status: "done"; video: Blob }
  | { status: "error"; error: string };

/** `isFinal` means that asking again can't change the answer. */
export class VideoApiError extends Error {
  constructor(message: string, readonly isFinal: boolean) {
    super(message);
  }
}

async function post(url: string, body: unknown, signal?: AbortSignal) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new VideoApiError(
      data?.error ?? "Something went wrong. Try again.",
      response.status === 400 || response.status === 404
    );
  }
  return response;
}

export async function startGeneration(request: VideoRequest) {
  const response = await post("/api/videos", request);
  const data: { operation: unknown } = await response.json();
  return data.operation;
}

export async function checkGeneration(operation: unknown, signal: AbortSignal): Promise<StatusResult> {
  const response = await post("/api/videos/status", { operation }, signal);
  if (response.headers.get("Content-Type")?.startsWith("video/")) {
    return { status: "done", video: await response.blob() };
  }
  return response.json();
}
