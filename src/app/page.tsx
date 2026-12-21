import { ArrowRightIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 p-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          openstudio
        </h1>
        <p className="text-muted-foreground">
          Next.js + shadcn/ui listos para empezar.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button>
          Empezar
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
      </div>
    </main>
  );
}
