"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Activity, Bookmark, Newspaper, Search, Trophy } from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Matches", icon: Activity },
  { href: "/news", label: "News", icon: Newspaper },
  { href: "/leagues", label: "Leagues", icon: Trophy },
  { href: "/following", label: "Following", icon: Bookmark },
  { href: "/search", label: "Search", icon: Search },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 border-t border-border/60 bg-black/80 backdrop-blur-md lg:static">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 text-sm">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href === "/" && pathname === "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex w-full items-center justify-center"
              aria-label={item.label}
            >
              <div
                className={cn(
                  "flex flex-col items-center gap-1 rounded-full px-3 py-2 text-foreground/70 transition-all",
                  isActive && "bg-primary/20 text-primary"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-[11px] font-medium uppercase tracking-wide">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
