"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { primaryNav, primaryCta } from "@/config/navigation";
import { site } from "@/config/site";
import { useScrollProgress } from "@/components/motion/ScrollProgress";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrolled } = useScrollProgress();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-editorial",
        scrolled ? "surface" : "bg-transparent border-transparent"
      )}
    >
      <nav aria-label="Primary" className="shell flex h-[var(--nav-height)] items-center justify-between">
        <Link href="#top" className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
          <span aria-hidden className="inline-block h-3 w-3 rounded-sm bg-cobalt" />
          {site.shortName}
          <span className="sr-only">{site.name} home</span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-ink-soft transition-colors hover:text-cobalt"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href={primaryCta.href}
            className="hidden rounded-full bg-cobalt px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-cobalt-600 sm:inline-flex"
          >
            {primaryCta.label}
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </nav>

      {/* Accessible mobile navigation drawer. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="surface border-t border-ink/10 lg:hidden"
      >
        <ul className="shell flex flex-col gap-1 py-4">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block rounded-lg px-3 py-3 text-base text-ink-soft hover:bg-white/60"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="mt-2 px-3">
            <Link
              href={primaryCta.href}
              className="block rounded-full bg-cobalt px-5 py-3 text-center text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              {primaryCta.label}
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
