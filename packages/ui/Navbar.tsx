"use client";

import { cn } from "@repo/shared/lib/cn";

const NAV_LINKS = [
  { href: "/pokemon", label: "Pokémon" },
  { href: "/berries", label: "Berries" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <a
          href="/"
          className="text-sm font-bold text-white/90 hover:text-white transition-colors tracking-wide"
        >
          Pokémon Explorer
        </a>
        <div className="flex items-center gap-1">
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all",
                "text-white/50 hover:text-white/80 hover:bg-white/5"
              )}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
