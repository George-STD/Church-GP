"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookMarked,
  BookOpen,
  ChevronDown,
  Columns2,
  PlayCircle,
  Scale,
  ScrollText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { VerseCard } from "@/components/ui/VerseCard";
import { COMPARISON_CARDS, ORTHODOX_CLARIFICATIONS } from "@/data/comparisons";
import { formatBibleRef } from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import type { ComparisonSide } from "@/types/theophany";

function SideHeaderCard({
  side,
  accent,
  label,
}: {
  side: ComparisonSide;
  accent: "lapis" | "gold" | "crimson";
  label: string;
}) {
  const accentStyles = {
    lapis:
      "border-lapis/35 bg-lapis/[0.06] dark:border-sky-400/35 dark:bg-lapis/25",
    gold: "border-gold/55 bg-gold/[0.08] dark:border-gold/45 dark:bg-gold/12",
    crimson:
      "border-crimson/35 bg-crimson/[0.06] dark:border-rose-400/35 dark:bg-crimson/20",
  }[accent];

  const badgeStyles = {
    lapis: "bg-primary text-gold-light",
    gold: "bg-gold/25 text-gold-dark dark:text-gold-light",
    crimson: "bg-crimson text-parchment dark:bg-crimson/90",
  }[accent];

  return (
    <div className={cn("flex h-full flex-col justify-between rounded-2xl border p-4", accentStyles)}>
      <div className="space-y-1.5">
        <span
          className={cn(
            "inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold",
            badgeStyles,
          )}
        >
          {label}
        </span>
        <h3 className="font-display text-lg font-bold leading-snug text-heading sm:text-xl">
          {side.title}
        </h3>
        {side.subtitle && <p className="text-xs leading-relaxed text-muted">{side.subtitle}</p>}
      </div>

      {side.reference && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark dark:text-gold-light">
          <BookOpen className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{formatBibleRef(side.reference)}</span>
        </p>
      )}
    </div>
  );
}

export function ComparisonsLab() {
  const [activeTabId, setActiveTabId] = useState<string>(COMPARISON_CARDS[0]?.id ?? "");
  const [openClarifications, setOpenClarifications] = useState<Set<string>>(
    () => new Set(ORTHODOX_CLARIFICATIONS[0] ? [ORTHODOX_CLARIFICATIONS[0].id] : []),
  );

  const activeCard =
    COMPARISON_CARDS.find((card) => card.id === activeTabId) ?? COMPARISON_CARDS[0];

  const hasThird = Boolean(activeCard?.third);

  const toggleClarification = (id: string) => {
    setOpenClarifications((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 pb-20 sm:px-6 lg:px-8">
      {/* Quick Jump Bar */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="#comparison-tables"
          className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-surface px-4 py-2 text-xs font-bold text-heading shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 sm:text-sm"
        >
          <Columns2 className="size-4 text-gold" aria-hidden="true" />
          <span>المقارنات اللاهوتية ({toArabicDigits(COMPARISON_CARDS.length)})</span>
        </a>
        <a
          href="#orthodox-clarifications"
          className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-surface px-4 py-2 text-xs font-bold text-heading shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 sm:text-sm"
        >
          <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
          <span>
            الإيضاحات العقائدية الأرثوذكسية ({toArabicDigits(ORTHODOX_CLARIFICATIONS.length)})
          </span>
        </a>
      </div>

      {/* ────────────────── PART 1: 5 TABBED COMPARISONS ────────────────── */}
      <section id="comparison-tables" className="scroll-mt-24 space-y-6">
        <div className="space-y-2 text-center sm:text-start">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark sm:text-sm dark:text-gold">
            <Scale className="size-4 text-gold" aria-hidden="true" />
            <span>المعمل اللاهوتي المقارن</span>
          </p>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            مقارنات كتابية وعقائدية دقيقة
          </h2>
        </div>

        {/* Comparison Tabs */}
        <div
          role="tablist"
          aria-label="المقارنات اللاهوتية الخمس"
          className="flex flex-wrap gap-2 rounded-3xl border border-gold/35 bg-surface/95 p-3 shadow-xs"
        >
          {COMPARISON_CARDS.map((card, index) => {
            const active = activeCard?.id === card.id;
            const isThreeWay = Boolean(card.third);
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTabId(card.id)}
                className={cn(
                  "relative flex cursor-pointer items-center gap-2 rounded-2xl border px-4 py-2.5 text-start text-xs font-bold transition-colors sm:text-sm",
                  active
                    ? "border-gold/55 text-primary-foreground"
                    : "border-transparent bg-parchment-deep/60 text-foreground/85 hover:border-gold/45 hover:text-heading dark:bg-night/75",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="comparison-active-tab"
                    className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-l from-lapis to-lapis-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  />
                )}
                <span
                  className={cn(
                    "flex size-6 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold",
                    active
                      ? "bg-white/15 text-gold-light"
                      : "bg-gold/18 text-gold-dark dark:text-gold-light",
                  )}
                >
                  {toArabicDigits(index + 1)}
                </span>
                <span>{card.title}</span>
                {isThreeWay && (
                  <span
                    className={cn(
                      "hidden rounded-full px-2 py-0.5 text-[10px] sm:inline-block",
                      active
                        ? "bg-gold/25 text-gold-light"
                        : "bg-gold/14 text-gold-dark dark:text-gold",
                    )}
                  >
                    ٣ أعمدة
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Comparison Content */}
        {activeCard && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-8"
            >
              {/* Header */}
              <div className="space-y-2 border-b border-border/80 pb-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-gold/45 bg-gold/12 px-3 py-0.5 text-xs font-bold text-gold-dark dark:text-gold-light">
                    {hasThird ? "مقارنة لاهوتية ثلاثية" : "مقارنة لاهوتية ثنائية"}
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    {toArabicDigits(activeCard.criteria.length)} أوجه للمقارنة
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                  {activeCard.title}
                </h3>
                {activeCard.subtitle && (
                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    {activeCard.subtitle}
                  </p>
                )}
              </div>

              {/* Side Summary Cards */}
              <div className={cn("grid gap-4", hasThird ? "md:grid-cols-3" : "md:grid-cols-2")}>
                <SideHeaderCard side={activeCard.first} accent="lapis" label="الطرف الأول" />
                <SideHeaderCard side={activeCard.second} accent="gold" label="الطرف الثاني" />
                {activeCard.third && (
                  <SideHeaderCard side={activeCard.third} accent="crimson" label="الطرف الثالث" />
                )}
              </div>

              {/* Desktop Styled Table */}
              <div className="hidden overflow-hidden rounded-2xl border border-gold/40 md:block">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="border-b border-gold/35 bg-parchment-deep/85 dark:bg-night">
                      <th
                        scope="col"
                        className="w-[18%] px-5 py-4 text-start text-xs font-bold tracking-wide text-gold-dark dark:text-gold"
                      >
                        وجه المقارنة
                      </th>
                      <th
                        scope="col"
                        className={cn(
                          "border-s border-border px-5 py-4 text-start font-display text-base font-bold text-heading",
                          hasThird ? "w-[27.33%]" : "w-[41%]",
                        )}
                      >
                        {activeCard.first.title}
                      </th>
                      <th
                        scope="col"
                        className={cn(
                          "border-s border-border px-5 py-4 text-start font-display text-base font-bold text-heading",
                          hasThird ? "w-[27.33%]" : "w-[41%]",
                        )}
                      >
                        {activeCard.second.title}
                      </th>
                      {activeCard.third && (
                        <th
                          scope="col"
                          className="w-[27.33%] border-s border-border px-5 py-4 text-start font-display text-base font-bold text-heading"
                        >
                          {activeCard.third.title}
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/80 text-sm leading-relaxed">
                    {activeCard.criteria.map((row, idx) => (
                      <tr
                        key={row.label}
                        className={cn(
                          "align-top transition-colors hover:bg-gold/[0.05]",
                          idx % 2 === 1 && "bg-parchment-deep/35 dark:bg-night/45",
                        )}
                      >
                        <th scope="row" className="px-5 py-4 text-start font-bold text-heading">
                          {row.label}
                        </th>
                        <td className="border-s border-border/80 px-5 py-4 text-foreground/90">
                          {row.first}
                        </td>
                        <td className="border-s border-border/80 px-5 py-4 text-foreground/90">
                          {row.second}
                        </td>
                        {hasThird && (
                          <td className="border-s border-border/80 px-5 py-4 text-foreground/90">
                            {row.third ?? "—"}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Readable Stacked Comparison Cards */}
              <div className="space-y-4 md:hidden">
                {activeCard.criteria.map((row) => (
                  <div
                    key={row.label}
                    className="overflow-hidden rounded-2xl border border-gold/40 bg-parchment-deep/35 dark:bg-night/65"
                  >
                    <div className="border-b border-border bg-parchment-deep/85 px-4 py-2.5 dark:bg-night">
                      <p className="font-display text-base font-bold text-heading">{row.label}</p>
                    </div>
                    <div className="divide-y divide-border/75 p-4 text-sm leading-relaxed">
                      <div className="border-s-[3px] border-s-lapis pb-3 ps-3 dark:border-s-sky-400">
                        <p className="mb-1 text-xs font-bold text-lapis dark:text-sky-300">
                          {activeCard.first.title}
                        </p>
                        <p className="text-foreground/90">{row.first}</p>
                      </div>

                      <div className="border-s-[3px] border-s-gold py-3 ps-3">
                        <p className="mb-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                          {activeCard.second.title}
                        </p>
                        <p className="text-foreground/90">{row.second}</p>
                      </div>

                      {activeCard.third && row.third && (
                        <div className="border-s-[3px] border-s-crimson pt-3 ps-3 dark:border-s-rose-400">
                          <p className="mb-1 text-xs font-bold text-crimson dark:text-rose-300">
                            {activeCard.third.title}
                          </p>
                          <p className="text-foreground/90">{row.third}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Orthodox Theological Conclusion */}
              <div className="rounded-2xl border border-gold/50 bg-gradient-to-l from-lapis/[0.08] via-gold/[0.08] to-transparent p-5 dark:from-lapis/25 dark:via-gold/10">
                <p className="mb-2 flex items-center gap-2 text-xs font-bold text-gold-dark sm:text-sm dark:text-gold-light">
                  <Sparkles className="size-4 text-gold" aria-hidden="true" />
                  <span>الخلاصة اللاهوتية الأرثوذكسية</span>
                </p>
                <p className="text-sm leading-[1.95] font-medium text-foreground sm:text-[15.5px]">
                  {activeCard.conclusion}
                </p>

                {/* Cross-links */}
                {((activeCard.episodeIds && activeCard.episodeIds.length > 0) ||
                  (activeCard.chapterIds && activeCard.chapterIds.length > 0)) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-gold/25 pt-3.5">
                    {activeCard.episodeIds?.map((epId) => (
                      <Link
                        key={`ep-${epId}`}
                        href={`/course/${epId}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-lapis to-lapis-light px-3 py-1 text-xs font-bold text-primary-foreground shadow-xs ring-1 ring-gold/45 transition-opacity hover:opacity-95"
                      >
                        <PlayCircle className="size-3.5 text-gold-light" aria-hidden="true" />
                        <span>الحلقة {toArabicDigits(epId)}</span>
                      </Link>
                    ))}
                    {activeCard.chapterIds?.map((chId) => (
                      <Link
                        key={`ch-${chId}`}
                        href={`/research#chapter-${chId}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-bold text-heading transition-colors hover:border-gold hover:bg-gold/10"
                      >
                        <BookOpen className="size-3.5 text-gold" aria-hidden="true" />
                        <span>الفصل {toArabicDigits(chId)}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      <OrnamentDivider className="mx-auto max-w-md" />

      {/* ────────────────── PART 2: ORTHODOX CLARIFICATIONS ACCORDION ────────────────── */}
      <section id="orthodox-clarifications" className="scroll-mt-24 space-y-6">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-gold-dark dark:text-gold">
            <ShieldCheck className="size-4 text-gold" aria-hidden="true" />
            <span>ضبط العقيدة والأمانة الآبائية</span>
          </p>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            إيضاحات عقائدية أرثوذكسية موثّقة
          </h2>
          <p className="text-sm leading-relaxed text-muted sm:text-base">
            تحقيقات عقائدية دقيقة تُميّز الظهور الإلهي الحقيقي عن الرمز النبوي وعن رؤساء الملائكة
            المخلوقين، موثّقة بأقوال الآباء ومراجع الكنيسة القبطية الأرثوذكسية.
          </p>
        </div>

        <div className="space-y-4">
          {ORTHODOX_CLARIFICATIONS.map((item, idx) => {
            const isOpen = openClarifications.has(item.id);
            return (
              <article
                key={item.id}
                className={cn(
                  "overflow-hidden rounded-3xl border bg-surface shadow-xs transition-all",
                  isOpen
                    ? "border-gold/75 ring-1 ring-gold/25"
                    : "border-border hover:border-gold/60",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleClarification(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-start transition-colors hover:bg-gold/[0.04] sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark font-display text-lg font-bold text-gold-light shadow-xs ring-1 ring-gold/45">
                      {toArabicDigits(idx + 1)}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">{item.question}</p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-parchment-deep/65 text-heading transition-transform duration-300 dark:bg-night",
                      isOpen && "rotate-180 border-gold bg-primary text-gold-light",
                    )}
                  >
                    <ChevronDown className="size-4.5" aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-6 border-t border-border/80 px-5 pt-5 pb-7 sm:px-7">
                        {/* Orthodox Verdict Box */}
                        <div className="rounded-2xl border border-gold/40 bg-gradient-to-l from-lapis via-lapis-dark to-night p-5 text-parchment shadow-md ring-1 ring-gold/30">
                          <p className="mb-2 flex items-center gap-2 text-xs font-bold text-gold-light">
                            <ShieldCheck className="size-4" aria-hidden="true" />
                            <span>الحسم العقائدي الأرثوذكسي</span>
                          </p>
                          <p className="text-sm leading-[1.95] text-parchment/95 sm:text-base">
                            {item.verdict}
                          </p>
                        </div>

                        {/* Structured Doctrinal Points */}
                        {item.points.length > 0 && (
                          <div className="grid gap-4 md:grid-cols-2">
                            {item.points.map((point, pIdx) => (
                              <div
                                key={point.heading}
                                className="rounded-2xl border border-border bg-parchment-deep/40 p-4 sm:p-5 dark:bg-night/65"
                              >
                                <p className="mb-2 flex items-center gap-2 font-display text-lg font-bold text-heading">
                                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/20 font-sans text-xs font-bold text-gold-dark dark:text-gold-light">
                                    {toArabicDigits(pIdx + 1)}
                                  </span>
                                  <span>{point.heading}</span>
                                </p>
                                <p className="text-sm leading-[1.9] text-foreground/90">
                                  {point.body}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Key Verses */}
                        {item.keyVerses.length > 0 && (
                          <div className="space-y-3">
                            <p className="flex items-center gap-2 text-xs font-bold text-gold-dark sm:text-sm dark:text-gold">
                              <BookOpen className="size-4" aria-hidden="true" />
                              <span>الشواهد الكتابية المؤيدة</span>
                            </p>
                            <div className="grid gap-3 md:grid-cols-2">
                              {item.keyVerses.map((ref, vIdx) => (
                                <VerseCard key={vIdx} reference={ref} compact />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Highlighted Documented Sources */}
                        {item.documentedSources.length > 0 && (
                          <div className="rounded-2xl border border-gold/55 bg-gold/[0.08] p-4 sm:p-5 dark:bg-gold/[0.1]">
                            <p className="mb-3 flex items-center gap-2 text-xs font-bold text-gold-dark sm:text-sm dark:text-gold-light">
                              <BookMarked className="size-4" aria-hidden="true" />
                              <span>المراجع والوثائق الآبائية والكنسية الموثّقة</span>
                            </p>
                            <ul className="space-y-2">
                              {item.documentedSources.map((src, sIdx) => (
                                <li
                                  key={sIdx}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed font-semibold text-foreground"
                                >
                                  <ScrollText
                                    className="mt-1 size-4 shrink-0 text-gold"
                                    aria-hidden="true"
                                  />
                                  <span>{src}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Cross-links */}
                        {((item.episodeIds && item.episodeIds.length > 0) ||
                          (item.chapterIds && item.chapterIds.length > 0)) && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {item.episodeIds?.map((epId) => (
                              <Link
                                key={`c-ep-${epId}`}
                                href={`/course/${epId}`}
                                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-lapis to-lapis-light px-3.5 py-1.5 text-xs font-bold text-primary-foreground shadow-xs ring-1 ring-gold/45 transition-opacity hover:opacity-95"
                              >
                                <PlayCircle className="size-3.5 text-gold-light" aria-hidden="true" />
                                <span>شاهد الحلقة {toArabicDigits(epId)}</span>
                              </Link>
                            ))}
                            {item.chapterIds?.map((chId) => (
                              <Link
                                key={`c-ch-${chId}`}
                                href={`/research#chapter-${chId}`}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-bold text-heading transition-colors hover:border-gold hover:bg-gold/10"
                              >
                                <BookOpen className="size-3.5 text-gold" aria-hidden="true" />
                                <span>اقرأ الفصل {toArabicDigits(chId)}</span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
