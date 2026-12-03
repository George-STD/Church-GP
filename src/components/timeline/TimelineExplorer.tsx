"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  MapPin,
  PlayCircle,
  Sparkles,
  User,
} from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import { VerseCard } from "@/components/ui/VerseCard";
import { BIBLICAL_ERA_LABELS, TIMELINE_EVENTS } from "@/data/timeline";
import {
  THEOPHANY_FORM_LABELS,
  THEOPHANY_FORM_STYLES,
  formatBibleRef,
} from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import type { BiblicalEra } from "@/types/theophany";

type EraFilter = "all" | BiblicalEra;

const ERA_ORDER: BiblicalEra[] = [
  "creation",
  "patriarchs",
  "exodus",
  "judges",
  "kingdom",
  "exile",
  "incarnation",
];

export function TimelineExplorer() {
  const [selectedEra, setSelectedEra] = useState<EraFilter>("all");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set());

  const eraCounts = useMemo(() => {
    const counts: Record<BiblicalEra, number> = {
      creation: 0,
      patriarchs: 0,
      exodus: 0,
      judges: 0,
      kingdom: 0,
      exile: 0,
      incarnation: 0,
    };
    for (const ev of TIMELINE_EVENTS) {
      counts[ev.era] += 1;
    }
    return counts;
  }, []);

  const visibleEvents = useMemo(
    () =>
      selectedEra === "all"
        ? TIMELINE_EVENTS
        : TIMELINE_EVENTS.filter((ev) => ev.era === selectedEra),
    [selectedEra],
  );

  const allExpanded =
    visibleEvents.length > 0 && visibleEvents.every((ev) => expandedIds.has(ev.id));

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleAllVisible = () => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (allExpanded) {
        for (const ev of visibleEvents) next.delete(ev.id);
      } else {
        for (const ev of visibleEvents) next.add(ev.id);
      }
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 pb-20 sm:px-6 lg:px-8">
      {/* ─────────────── Era Filter Pills & Controls ─────────────── */}
      <section
        aria-label="تصفية محطات الخط الزمني حسب الحقبة"
        className="space-y-4 rounded-3xl border border-gold/40 bg-surface/95 p-5 shadow-xs sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-bold text-gold-dark sm:text-sm dark:text-gold-light">
            اختر الحقبة الكتابية ({toArabicDigits(visibleEvents.length)} من{" "}
            {toArabicDigits(TIMELINE_EVENTS.length)} محطة):
          </p>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-parchment-deep/65 px-3.5 py-1.5 text-xs font-bold text-heading transition-colors hover:border-gold hover:bg-gold/10 dark:bg-night"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="size-3.5 text-gold" aria-hidden="true" />
                <span>طيّ جميع التفاصيل</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="size-3.5 text-gold" aria-hidden="true" />
                <span>توسيع جميع التفاصيل</span>
              </>
            )}
          </button>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="الحقب الكتابية">
          <button
            type="button"
            role="tab"
            aria-selected={selectedEra === "all"}
            onClick={() => setSelectedEra("all")}
            className={cn(
              "relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm",
              selectedEra === "all"
                ? "border-gold/55 text-primary-foreground"
                : "border-border bg-surface text-foreground/85 hover:border-gold/65 hover:text-heading",
            )}
          >
            {selectedEra === "all" && (
              <motion.span
                layoutId="timeline-era-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-l from-lapis to-lapis-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            )}
            <span>جميع الحقب</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-[11px]",
                selectedEra === "all"
                  ? "bg-white/15 text-gold-light"
                  : "bg-parchment-deep text-muted dark:bg-night",
              )}
            >
              {toArabicDigits(TIMELINE_EVENTS.length)}
            </span>
          </button>

          {ERA_ORDER.map((era) => {
            const active = selectedEra === era;
            return (
              <button
                key={era}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedEra(era)}
                className={cn(
                  "relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm",
                  active
                    ? "border-gold/55 text-primary-foreground"
                    : "border-border bg-surface text-foreground/85 hover:border-gold/65 hover:text-heading",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="timeline-era-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-l from-lapis to-lapis-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span>{BIBLICAL_ERA_LABELS[era]}</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px]",
                    active
                      ? "bg-white/15 text-gold-light"
                      : "bg-parchment-deep text-muted dark:bg-night",
                  )}
                >
                  {toArabicDigits(eraCounts[era])}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─────────────── Vertical RTL Timeline Spine & Cards ─────────────── */}
      <section aria-label="المحطات الزمنية للظهورات الإلهية" className="relative">
        {/* Continuous vertical illuminated spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-5 bottom-4 w-0.5 bg-gradient-to-b from-gold/35 via-gold/80 to-crimson/70 lg:right-1/2 lg:translate-x-1/2"
        />

        <ol className="space-y-8 lg:space-y-10">
          {visibleEvents.map((event, idx) => {
            const isExpanded = expandedIds.has(event.id);
            const isIncarnation = event.era === "incarnation";
            const isStartSide = idx % 2 === 0;

            return (
              <motion.li
                key={event.id}
                layout="position"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative pe-0 ps-14 lg:grid lg:grid-cols-2 lg:gap-12 lg:ps-0"
              >
                {/* Station Medallion Node on the spine */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute top-6 right-5 z-10 flex size-10 translate-x-1/2 items-center justify-center rounded-full border-2 shadow-md transition-transform duration-300 lg:right-1/2 lg:translate-x-1/2",
                    isIncarnation
                      ? "size-11 border-gold bg-gradient-to-br from-crimson to-lapis text-gold-light ring-4 ring-gold/30"
                      : isExpanded
                        ? "scale-110 border-gold bg-gradient-to-br from-lapis to-lapis-dark text-gold-light ring-4 ring-gold/25"
                        : "border-gold/75 bg-surface font-display text-sm font-bold text-heading dark:bg-night-elevated",
                  )}
                >
                  {isIncarnation ? (
                    <CopticCross className="size-5" />
                  ) : (
                    <span className="font-display text-sm font-bold">
                      {toArabicDigits(event.order)}
                    </span>
                  )}
                </div>

                {/* Desktop empty spacer when card sits on the opposite side */}
                {!isStartSide && <div className="hidden lg:block" aria-hidden="true" />}

                {/* Station Card */}
                <div className={cn(isStartSide ? "lg:pe-4" : "lg:ps-4")}>
                  <article
                    className={cn(
                      "relative overflow-hidden rounded-3xl border bg-surface p-5 shadow-xs transition-all duration-300 hover:shadow-md sm:p-6",
                      isIncarnation
                        ? "border-gold bg-gradient-to-br from-lapis/[0.08] via-surface to-crimson/[0.07] ring-1 ring-gold/45 dark:from-lapis/30 dark:via-night-elevated dark:to-crimson/20"
                        : isExpanded
                          ? "border-gold/75 ring-1 ring-gold/25"
                          : "border-border hover:border-gold/65",
                    )}
                  >
                    {/* Header badges */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-gold/40 bg-gold/12 px-2.5 py-0.5 text-[11px] font-bold text-gold-dark dark:text-gold-light">
                        {BIBLICAL_ERA_LABELS[event.era]}
                      </span>

                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold",
                          THEOPHANY_FORM_STYLES[event.form],
                        )}
                      >
                        {THEOPHANY_FORM_LABELS[event.form]}
                      </span>

                      {event.approxDate && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                          <Calendar className="size-3 text-gold" aria-hidden="true" />
                          <span>{event.approxDate}</span>
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
                      <span className="me-1.5 text-sm font-bold text-gold-dark dark:text-gold">
                        {toArabicDigits(event.order)}.
                      </span>
                      {event.title}
                    </h2>

                    {/* Recipient, Location, Scripture ref */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="size-3.5 text-gold" aria-hidden="true" />
                        <span>
                          <strong className="font-semibold text-foreground/90">المُعلَن له:</strong>{" "}
                          {event.recipient}
                        </span>
                      </span>

                      {event.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-gold" aria-hidden="true" />
                          <span>{event.location}</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5 font-semibold text-gold-dark dark:text-gold-light">
                        <BookOpen className="size-3.5" aria-hidden="true" />
                        <span>{formatBibleRef(event.reference)}</span>
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-3.5 text-sm leading-[1.9] text-foreground/90 sm:text-[15px]">
                      {event.description}
                    </p>

                    {/* Expandable Theological Significance & Bible Verse */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          key="details"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 space-y-4 border-t border-border/80 pt-5">
                            <VerseCard reference={event.reference} compact />

                            <div className="rounded-2xl border border-gold/35 bg-parchment-deep/55 p-4 dark:bg-night/70">
                              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-gold-dark dark:text-gold-light">
                                <Sparkles className="size-3.5 text-gold" aria-hidden="true" />
                                <span>الدلالة اللاهوتية الأرثوذكسية</span>
                              </p>
                              <p className="text-sm leading-[1.9] text-foreground/95">
                                {event.theologicalSignificance}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Bar */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-border/70 pt-4">
                      <button
                        type="button"
                        onClick={() => toggleExpand(event.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-parchment-deep/60 px-3.5 py-1.5 text-xs font-bold text-heading transition-colors hover:border-gold hover:bg-gold/10 dark:bg-night"
                      >
                        <span>
                          {isExpanded ? "إخفاء التفاصيل" : "عرض الشاهد والدلالة اللاهوتية"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "size-3.5 text-gold transition-transform duration-200",
                            isExpanded && "rotate-180",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        {event.chapterId && (
                          <Link
                            href={`/research#chapter-${event.chapterId}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-bold text-muted transition-colors hover:border-gold hover:text-heading"
                          >
                            <BookOpen className="size-3.5 text-gold" aria-hidden="true" />
                            <span>الفصل {toArabicDigits(event.chapterId)}</span>
                          </Link>
                        )}

                        {event.episodeId && (
                          <Link
                            href={`/course/${event.episodeId}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-lapis to-lapis-light px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-xs ring-1 ring-gold/45 transition-all hover:opacity-95"
                          >
                            <PlayCircle className="size-3.5 text-gold-light" aria-hidden="true" />
                            <span>الحلقة {toArabicDigits(event.episodeId)}</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </div>

                {/* Desktop empty spacer when card sits on the start side */}
                {isStartSide && <div className="hidden lg:block" aria-hidden="true" />}
              </motion.li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
