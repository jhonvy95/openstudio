import { notFound } from "next/navigation";

import { HistoryView } from "@/components/video/history-view";
import { VideoDetailDialog } from "@/components/video/video-detail-dialog";
import { generations, getGeneration } from "@/lib/mock-data";

export function generateStaticParams() {
  return generations
    .filter((generation) => generation.status === "done")
    .map((generation) => ({ id: generation.id }));
}

/** Video — Detail: the History stage with the clip opened over it. */
export default async function VideoDetailPage({
  params,
}: PageProps<"/video/history/[id]">) {
  const { id } = await params;
  const generation = getGeneration(id);
  if (!generation || generation.status !== "done") notFound();

  return (
    <>
      <HistoryView />
      <VideoDetailDialog generation={generation} />
    </>
  );
}
