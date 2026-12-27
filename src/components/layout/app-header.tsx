"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FolderIcon, SearchIcon } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

const navItems = [
  { href: "/", label: "Explore", match: (path: string) => path === "/" },
  { href: "/video", label: "Video", match: (path: string) => path.startsWith("/video") },
  { href: "/image", label: "Image", match: (path: string) => path.startsWith("/image") },
  { href: "/audio", label: "Audio", match: (path: string) => path.startsWith("/audio") },
];

export function AppHeader() {
  return (
    <header className="flex h-15 shrink-0 items-center justify-between px-5">
      <div className="flex items-center gap-7">
        <Logo />
        {/* The path is unknown while prerendering dynamic routes. */}
        <Suspense fallback={<MainNav />}>
          <ActiveMainNav />
        </Suspense>
      </div>

      <div className="flex items-center gap-2.5">
        <InputGroup className="w-56 border-transparent bg-surface">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput placeholder="Search" aria-label="Search" />
          <InputGroupAddon align="inline-end">
            <Kbd>⌘K</Kbd>
          </InputGroupAddon>
        </InputGroup>
        <Button
          variant="secondary"
          nativeButton={false}
          render={<Link href="/video/history" />}
        >
          <FolderIcon data-icon="inline-start" className="fill-primary text-primary" />
          Assets
        </Button>
        <Avatar>
          <AvatarFallback className="bg-linear-to-br from-[#ffb08a] to-primary text-xs font-semibold text-primary-foreground">
            JV
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}

function ActiveMainNav() {
  return <MainNav pathname={usePathname()} />;
}

function MainNav({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Main" className="flex items-center gap-0.5">
      {navItems.map((item) => {
        const isActive = pathname !== undefined && item.match(pathname);
        return (
          <Button
            key={item.href}
            variant={isActive ? "secondary" : "ghost"}
            aria-current={isActive ? "page" : undefined}
            nativeButton={false}
            render={<Link href={item.href} />}
            className={isActive ? undefined : "text-muted-foreground"}
          >
            {item.label}
          </Button>
        );
      })}
    </nav>
  );
}
