import { ComposePanel } from "@/components/video/compose-panel";

/**
 * Video workspace: the compose panel stays mounted on the left while the
 * right-hand stage swaps between How it works, Preset Picker and History.
 */
export default function VideoLayout({ children }: LayoutProps<"/video">) {
  return (
    <div className="flex min-h-0 flex-1 gap-3 px-3 pb-3">
      <ComposePanel />
      <main className="flex min-w-0 flex-1 flex-col gap-3.5 overflow-hidden rounded-xl border bg-[#0e0e10] p-3.5">
        {children}
      </main>
    </div>
  );
}
