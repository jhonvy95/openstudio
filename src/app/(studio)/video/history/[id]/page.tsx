import { Suspense } from "react";

import { HistoryView } from "@/components/video/history-view";
import { VideoDetail } from "@/components/video/video-detail";

/** Video — Detail: the History stage with the clip opened over it. */
export default function VideoDetailPage({ params }: PageProps<"/video/history/[id]">) {
  return (
    <>
      <HistoryView />
      <Suspense>
        <VideoDetail params={params} />
      </Suspense>
    </>
  );
}
