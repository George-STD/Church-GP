"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { NAV_LINKS, SITE, isActivePath } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  // Menu auto-closes on navigation: it is only "open" for the path it was opened on.
  const open = openFor === pathname;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <nav
        aria-label="القائمة الرئيسية"
        className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <CopticCross className="size-7 text-burgundy dark:text-gold" />
          <span className="font-display text-base font-bold text-heading sm:text-lg">
            الظهورات الإلهية في العهد القديم
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="ms-auto hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActivePath(pathname, href);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block border-b-2 px-3 py-5 text-sm font-semibold transition-colors",
                    active
                      ? "border-primary text-heading dark:border-gold"
                      : "border-transparent text-foreground/70 hover:text-foreground",
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="ms-auto flex items-center gap-2 lg:ms-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpenFor(open ? null : pathname)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-surface text-heading lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-nav" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto max-w-7xl divide-y divide-border px-4 py-2 sm:px-6">
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActivePath(pathname, href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpenFor(null)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block px-1 py-3 font-semibold transition-colors",
                      active
                        ? "text-heading"
                        : "text-foreground hover:text-heading",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="border-t border-border py-3 text-center text-xs text-muted">
            {SITE.church} — {SITE.location}
          </p>
        </div>
      )}
    </header>
  );
}
