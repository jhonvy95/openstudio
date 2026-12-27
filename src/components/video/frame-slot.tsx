"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

import { MediaFrame } from "@/components/media/media-frame";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { frameUrlSchema } from "@/lib/video/model";

/** Start or end frame. Takes a URL because Seedance can't receive image files. */
export function FrameSlot({
  label,
  url,
  onChange,
  disabled = false,
}: {
  label: string;
  url?: string;
  onChange: (url: string | undefined) => void;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState<string>();
  const inputId = `${label.toLowerCase().replace(" ", "-")}-url`;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // React bubbles submit through the portal: without this, setting a frame
    // would also submit the compose form and start a paid generation.
    event.stopPropagation();
    const value = String(new FormData(event.currentTarget).get("url")).trim();
    const parsed = frameUrlSchema.safeParse(value);
    if (!parsed.success) {
      setError(parsed.error.issues[0].message);
      return;
    }
    onChange(new URL(parsed.data).href);
    setOpen(false);
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setError(undefined);
      }}
    >
      <PopoverTrigger
        disabled={disabled}
        className="relative h-23 flex-1 overflow-hidden rounded-[10px] bg-surface text-xs font-medium transition-colors outline-none hover:bg-raised focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50"
      >
        {url ? (
          <MediaFrame
            gradient={`linear-gradient(transparent 50%, rgb(0 0 0 / 70%)), url(${JSON.stringify(url)})`}
            className="flex size-full items-end justify-center rounded-none bg-cover bg-center p-2 text-white"
          >
            {label}
          </MediaFrame>
        ) : (
          <span className="flex size-full flex-col items-center justify-center gap-2">
            <span className="absolute top-1.5 right-2 text-[10px] font-normal text-muted-foreground">
              Optional
            </span>
            <ImageIcon className="size-4.5 text-muted-foreground" />
            {label}
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80">
        <PopoverTitle>{label}</PopoverTitle>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <Field data-invalid={error ? true : undefined}>
            <FieldLabel htmlFor={inputId}>Image URL</FieldLabel>
            <Input
              id={inputId}
              name="url"
              type="url"
              defaultValue={url}
              placeholder="https://"
              aria-invalid={error ? true : undefined}
            />
            {error ? (
              <FieldError>{error}</FieldError>
            ) : (
              <FieldDescription>Must be publicly reachable, 300 to 6000 px per side.</FieldDescription>
            )}
          </Field>
          <div className="flex justify-end gap-2">
            {url && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  onChange(undefined);
                  setOpen(false);
                }}
              >
                Remove
              </Button>
            )}
            <Button type="submit">Use image</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  );
}
