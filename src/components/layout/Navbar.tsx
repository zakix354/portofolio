"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { GlassCard } from "@/components/ui/GlassCard";

const LINKS = [
  { href: "#about", label: "Tentang" },
  { href: "#projects", label: "Proyek" },
  { href: "#contact", label: "Kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto w-[92%] max-w-5xl">
      <GlassCard className="flex items-center justify-between px-5 py-3">
        <Link
          href="#top"
          className="font-display text-lg font-bold text-sky-900 dark:text-sky-50"
        >
          langit<span className="text-sky-500">.dev</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-sky-800/80 hover:text-sky-600 dark:text-sky-100/80 dark:hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Buka menu navigasi"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-white/40 backdrop-blur-md dark:border-white/10 dark:bg-white/10 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </GlassCard>

      {open && (
        <GlassCard className="mt-2 flex flex-col gap-1 p-4 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-sky-800 hover:bg-white/40 dark:text-sky-100 dark:hover:bg-white/10"
            >
              {link.label}
            </a>
          ))}
        </GlassCard>
      )}
    </header>
  );
}
