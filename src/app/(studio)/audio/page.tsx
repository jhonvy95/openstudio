import { AudioLinesIcon } from "lucide-react";

import { ComingSoon } from "@/components/layout/coming-soon";

export default function AudioPage() {
  return (
    <ComingSoon
      icon={AudioLinesIcon}
      title="Audio is coming soon"
      description="Add voice, music and sound effects to your clips."
    />
  );
}
