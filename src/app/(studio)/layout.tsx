import { AppHeader } from "@/components/layout/app-header";

/** App shell shared by every OpenStudio screen: top bar + page body. */
export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex h-dvh flex-col">
      <AppHeader />
      <div className="flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
