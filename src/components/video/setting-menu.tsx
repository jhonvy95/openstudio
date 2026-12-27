"use client";

import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

/** Compact single-choice setting: duration, aspect ratio or quality. */
export function SettingMenu<T extends string | number>({
  icon: Icon,
  name,
  value,
  options,
  onChange,
  format = String,
  overrideLabel,
}: {
  icon: LucideIcon;
  name: string;
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
  format?: (value: T) => string;
  /** Shown instead of the value when something else decides this setting. */
  overrideLabel?: string;
}) {
  const label = overrideLabel ?? format(value);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        disabled={overrideLabel !== undefined}
        render={
          <Button
            variant="secondary"
            aria-label={`${name}: ${label}`}
            className="h-9.5 flex-1 justify-start bg-surface text-xs font-semibold"
          />
        }
      >
        <Icon data-icon="inline-start" />
        {label}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{name}</DropdownMenuLabel>
          <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
            {options.map((option) => (
              <DropdownMenuRadioItem key={option} value={option} closeOnClick>
                {format(option)}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
