import { ImageIcon } from "lucide-react";

import { ComingSoon } from "@/components/layout/coming-soon";

export default function ImagePage() {
  return (
    <ComingSoon
      icon={ImageIcon}
      title="Image is coming soon"
      description="Generate stills to use as start and end frames for your videos."
    />
  );
}
