import { AppHeader } from "@/components/layout/app-header";
import { VideoStudioProvider } from "@/components/video/studio-provider";

/** App shell shared by every OpenStudio screen: top bar + page body. */
export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <VideoStudioProvider>
      <div className="flex h-dvh flex-col">
        <AppHeader />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </VideoStudioProvider>
  );
}
