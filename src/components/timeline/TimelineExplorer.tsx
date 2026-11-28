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
  User,
} from "lucide-react";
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
      {/* ─────────────── Era Filter Tabs & Controls ─────────────── */}
      <section
        aria-label="تصفية محطات الخط الزمني حسب الحقبة"
        className="panel space-y-4 p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">
            اختر الحقبة الكتابية ({toArabicDigits(visibleEvents.length)} من{" "}
            {toArabicDigits(TIMELINE_EVENTS.length)} محطة)
          </p>

          <button
            type="button"
            onClick={toggleAllVisible}
            className="btn-secondary cursor-pointer px-3 py-1.5 text-xs"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="size-3.5 text-gold-dark dark:text-gold" />
                <span>طيّ جميع التفاصيل</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="size-3.5 text-gold-dark dark:text-gold" />
                <span>توسيع جميع التفاصيل</span>
              </>
            )}
          </button>
        </div>

        <div
          className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border"
          role="tablist"
          aria-label="الحقب الكتابية"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedEra === "all"}
            onClick={() => setSelectedEra("all")}
            className={cn(
              "-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition-colors sm:text-sm",
              selectedEra === "all"
                ? "border-primary text-heading dark:border-gold"
                : "border-transparent text-muted hover:text-foreground",
            )}
          >
            <span>جميع الحقب</span>
            <span className="font-normal text-muted">
              ({toArabicDigits(TIMELINE_EVENTS.length)})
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
                  "-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-xs font-semibold transition-colors sm:text-sm",
                  active
                    ? "border-primary text-heading dark:border-gold"
                    : "border-transparent text-muted hover:text-foreground",
                )}
              >
                <span>{BIBLICAL_ERA_LABELS[era]}</span>
                <span className="font-normal text-muted">
                  ({toArabicDigits(eraCounts[era])})
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─────────────── Vertical RTL Timeline Spine & Cards ─────────────── */}
      <section aria-label="المحطات الزمنية للظهورات الإلهية" className="relative">
        {/* Continuous vertical hairline spine */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-4 right-5 bottom-4 w-px bg-border lg:right-1/2 lg:translate-x-1/2"
        />

        <ol className="space-y-8 lg:space-y-10">
          {visibleEvents.map((event, idx) => {
            const isExpanded = expandedIds.has(event.id);
            const isIncarnation = event.era === "incarnation";
            const isStartSide = idx % 2 === 0;

            return (
              <li
                key={event.id}
                className="relative pe-0 ps-12 lg:grid lg:grid-cols-2 lg:gap-12 lg:ps-0"
              >
                {/* Small dot on the spine */}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute top-7 right-5 z-10 translate-x-1/2 rounded-full lg:right-1/2 lg:translate-x-1/2",
                    isIncarnation
                      ? "size-4 bg-burgundy dark:bg-gold"
                      : "size-3 border-2 border-gold bg-background",
                  )}
                />

                {/* Desktop empty spacer when card sits on the opposite side */}
                {!isStartSide && <div className="hidden lg:block" aria-hidden="true" />}

                {/* Station Card */}
                <div className={cn(isStartSide ? "lg:pe-4" : "lg:ps-4")}>
                  <article
                    className={cn(
                      "panel p-5 transition-colors sm:p-6",
                      isIncarnation
                        ? "border-burgundy/50 dark:border-gold/60"
                        : isExpanded
                          ? "border-foreground/30"
                          : "hover:border-foreground/30",
                    )}
                  >
                    {/* Metadata line */}
                    <p className="text-xs text-muted">
                      <span>{BIBLICAL_ERA_LABELS[event.era]}</span>
                      {" · "}
                      <span className={THEOPHANY_FORM_STYLES[event.form]}>
                        {THEOPHANY_FORM_LABELS[event.form]}
                      </span>
                      {event.approxDate && (
                        <>
                          {" · "}
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="inline size-3 text-gold-dark dark:text-gold" />
                            <span>{event.approxDate}</span>
                          </span>
                        </>
                      )}
                    </p>

                    {/* Title */}
                    <h2 className="mt-2.5 font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
                      <span className="me-1.5 text-sm font-bold text-gold-dark dark:text-gold">
                        {toArabicDigits(event.order)}.
                      </span>
                      {event.title}
                    </h2>

                    {/* Recipient, Location, Scripture ref */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <User className="size-3.5 text-gold-dark dark:text-gold" />
                        <span>
                          <strong className="font-semibold text-foreground/90">المُعلَن له:</strong>{" "}
                          {event.recipient}
                        </span>
                      </span>

                      {event.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="size-3.5 text-gold-dark dark:text-gold" />
                          <span>{event.location}</span>
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1.5 font-semibold text-gold-dark dark:text-gold">
                        <BookOpen className="size-3.5" />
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
                          transition={{ duration: 0.25, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 space-y-4 border-t border-border pt-5">
                            <VerseCard reference={event.reference} compact />

                            <div className="border-s-2 border-gold ps-4">
                              <p className="eyebrow mb-1">الدلالة اللاهوتية الأرثوذكسية</p>
                              <p className="text-sm leading-[1.9] text-foreground/95">
                                {event.theologicalSignificance}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Action Bar */}
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2.5 border-t border-border pt-4">
                      <button
                        type="button"
                        onClick={() => toggleExpand(event.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-heading transition-colors hover:text-burgundy dark:text-gold-light"
                      >
                        <span>
                          {isExpanded ? "إخفاء التفاصيل" : "عرض الشاهد والدلالة اللاهوتية"}
                        </span>
                        <ChevronDown
                          className={cn(
                            "size-4 text-gold-dark transition-transform duration-200 dark:text-gold",
                            isExpanded && "rotate-180",
                          )}
                        />
                      </button>

                      <div className="flex flex-wrap items-center gap-3">
                        {event.chapterId && (
                          <Link
                            href={`/research#chapter-${event.chapterId}`}
                            className="text-link text-sm"
                          >
                            الفصل {toArabicDigits(event.chapterId)}
                          </Link>
                        )}

                        {event.episodeId && (
                          <Link
                            href={`/course/${event.episodeId}`}
                            className="btn-secondary px-3 py-1.5 text-xs"
                          >
                            الحلقة {toArabicDigits(event.episodeId)}
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </div>

                {/* Desktop empty spacer when card sits on the start side */}
                {isStartSide && <div className="hidden lg:block" aria-hidden="true" />}
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
