"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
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
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65">
      <nav aria-label="القائمة الرئيسية" className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="group flex shrink-0 items-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-full bg-primary text-gold shadow-sm ring-1 ring-gold/40 transition-transform group-hover:rotate-45">
            <CopticCross className="size-6" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-lg font-bold text-heading">الظهورات الإلهية</span>
            <span className="text-[11px] font-medium text-muted">في العهد القديم</span>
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
                    "relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    active ? "text-primary-foreground" : "text-foreground/80 hover:text-heading",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-sm ring-1 ring-gold/40"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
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
            className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface/70 text-heading lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <ul className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:grid-cols-2 sm:px-6">
              {NAV_LINKS.map(({ href, label, icon: Icon }, i) => {
                const active = isActivePath(pathname, href);
                return (
                  <motion.li
                    key={href}
                    initial={{ x: 16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={href}
                      onClick={() => setOpenFor(null)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-4 py-3 font-semibold transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground hover:bg-gold/10 hover:text-heading",
                      )}
                    >
                      <Icon className={cn("size-5", active ? "text-gold-light" : "text-gold")} />
                      {label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <p className="pb-4 text-center text-xs text-muted">{SITE.church} — {SITE.location}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
