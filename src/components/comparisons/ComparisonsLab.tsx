"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, ChevronDown } from "lucide-react";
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
  accent: "burgundy" | "gold" | "slate";
  label: string;
}) {
  const accentStyles = {
    burgundy:
      "border-burgundy/35 bg-burgundy/[0.04] dark:border-burgundy-light/45 dark:bg-burgundy/15",
    gold: "border-gold/50 bg-gold/[0.06] dark:border-gold/40 dark:bg-gold/10",
    slate: "border-border bg-parchment-deep/60 dark:bg-night",
  }[accent];

  const labelStyles = {
    burgundy: "text-burgundy dark:text-gold-light",
    gold: "text-gold-dark dark:text-gold",
    slate: "text-muted",
  }[accent];

  return (
    <div className={cn("flex h-full flex-col justify-between rounded-md border p-4", accentStyles)}>
      <div className="space-y-1.5">
        <p className={cn("text-xs font-semibold", labelStyles)}>{label}</p>
        <h3 className="font-display text-lg font-bold leading-snug text-heading sm:text-xl">
          {side.title}
        </h3>
        {side.subtitle && <p className="text-xs leading-relaxed text-muted">{side.subtitle}</p>}
      </div>

      {side.reference && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark dark:text-gold">
          <BookOpen className="size-3.5 shrink-0" />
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
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
        <a href="#comparison-tables" className="text-link">
          المقارنات اللاهوتية ({toArabicDigits(COMPARISON_CARDS.length)})
        </a>
        <a href="#orthodox-clarifications" className="text-link">
          الإيضاحات العقائدية الأرثوذكسية ({toArabicDigits(ORTHODOX_CLARIFICATIONS.length)})
        </a>
      </div>

      {/* ────────────────── PART 1: 5 TABBED COMPARISONS ────────────────── */}
      <section id="comparison-tables" className="scroll-mt-24 space-y-6">
        <div className="space-y-2">
          <p className="eyebrow">المعمل اللاهوتي المقارن</p>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            مقارنات كتابية وعقائدية دقيقة
          </h2>
        </div>

        {/* Comparison Underline Tabs */}
        <div
          role="tablist"
          aria-label="المقارنات اللاهوتية الخمس"
          className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border"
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
                  "-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-start text-sm font-semibold transition-colors",
                  active
                    ? "border-primary text-heading dark:border-gold"
                    : "border-transparent text-muted hover:text-foreground",
                )}
              >
                <span className="font-display text-gold-dark dark:text-gold">
                  {toArabicDigits(index + 1)}.
                </span>
                <span>{card.title}</span>
                {isThreeWay && (
                  <span className="hidden text-xs font-normal text-muted sm:inline">
                    (٣ أعمدة)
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
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="panel space-y-6 p-5 sm:p-8"
            >
              {/* Header */}
              <div className="space-y-2 border-b border-border pb-5">
                <p className="text-xs text-muted">
                  {hasThird ? "مقارنة لاهوتية ثلاثية" : "مقارنة لاهوتية ثنائية"} ·{" "}
                  {toArabicDigits(activeCard.criteria.length)} أوجه للمقارنة
                </p>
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
              <div
                className={cn(
                  "grid gap-4",
                  hasThird ? "md:grid-cols-3" : "md:grid-cols-2",
                )}
              >
                <SideHeaderCard side={activeCard.first} accent="burgundy" label="الطرف الأول" />
                <SideHeaderCard side={activeCard.second} accent="gold" label="الطرف الثاني" />
                {activeCard.third && (
                  <SideHeaderCard side={activeCard.third} accent="slate" label="الطرف الثالث" />
                )}
              </div>

              {/* Desktop Styled Table (2-col OR 3-col cleanly) */}
              <div className="hidden overflow-hidden rounded-lg border border-border md:block">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="border-b border-border bg-parchment-deep/80 dark:bg-night">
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
                  <tbody className="divide-y divide-border text-sm leading-relaxed">
                    {activeCard.criteria.map((row, idx) => (
                      <tr
                        key={row.label}
                        className={cn(
                          "align-top transition-colors hover:bg-foreground/[0.02]",
                          idx % 2 === 1 && "bg-parchment-deep/30 dark:bg-night/40",
                        )}
                      >
                        <th
                          scope="row"
                          className="px-5 py-4 text-start font-bold text-heading"
                        >
                          {row.label}
                        </th>
                        <td className="border-s border-border px-5 py-4 text-foreground/90">
                          {row.first}
                        </td>
                        <td className="border-s border-border px-5 py-4 text-foreground/90">
                          {row.second}
                        </td>
                        {hasThird && (
                          <td className="border-s border-border px-5 py-4 text-foreground/90">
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
                    className="overflow-hidden rounded-lg border border-border bg-parchment-deep/30 dark:bg-night/60"
                  >
                    <div className="border-b border-border bg-parchment-deep/80 px-4 py-2.5 dark:bg-night">
                      <p className="font-display text-base font-bold text-heading">{row.label}</p>
                    </div>
                    <div className="divide-y divide-border p-4 text-sm leading-relaxed">
                      <div className="border-s-2 border-s-burgundy pb-3 ps-3">
                        <p className="mb-1 text-xs font-bold text-burgundy dark:text-gold-light">
                          {activeCard.first.title}
                        </p>
                        <p className="text-foreground/90">{row.first}</p>
                      </div>

                      <div className="border-s-2 border-s-gold py-3 ps-3">
                        <p className="mb-1 text-xs font-bold text-gold-dark dark:text-gold">
                          {activeCard.second.title}
                        </p>
                        <p className="text-foreground/90">{row.second}</p>
                      </div>

                      {activeCard.third && row.third && (
                        <div className="border-s-2 border-s-muted pt-3 ps-3">
                          <p className="mb-1 text-xs font-bold text-muted">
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
              <div className="border-s-2 border-burgundy ps-4 dark:border-gold">
                <p className="eyebrow mb-1.5">الخلاصة اللاهوتية الأرثوذكسية</p>
                <p className="text-sm leading-[1.95] font-medium text-foreground sm:text-[15.5px]">
                  {activeCard.conclusion}
                </p>

                {/* Cross-links */}
                {((activeCard.episodeIds && activeCard.episodeIds.length > 0) ||
                  (activeCard.chapterIds && activeCard.chapterIds.length > 0)) && (
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-sm">
                    {activeCard.episodeIds?.map((epId) => (
                      <Link key={`ep-${epId}`} href={`/course/${epId}`} className="text-link">
                        الحلقة {toArabicDigits(epId)}
                      </Link>
                    ))}
                    {activeCard.chapterIds?.map((chId) => (
                      <Link
                        key={`ch-${chId}`}
                        href={`/research#chapter-${chId}`}
                        className="text-link"
                      >
                        الفصل {toArabicDigits(chId)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      <div className="border-t border-border" />

      {/* ────────────────── PART 2: ORTHODOX CLARIFICATIONS ACCORDION ────────────────── */}
      <section id="orthodox-clarifications" className="scroll-mt-24 space-y-6">
        <div className="max-w-3xl space-y-2.5">
          <p className="eyebrow">ضبط العقيدة والأمانة الآبائية</p>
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
                  "panel overflow-hidden transition-colors",
                  isOpen ? "border-foreground/30" : "hover:border-foreground/30",
                )}
              >
                <button
                  type="button"
                  onClick={() => toggleClarification(item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-start transition-colors hover:bg-foreground/[0.02] sm:p-7"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="shrink-0 font-display text-2xl font-bold text-gold-dark dark:text-gold">
                      {toArabicDigits(idx + 1)}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-display text-xl font-bold leading-snug text-heading sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted">{item.question}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={cn(
                      "mt-1.5 size-5 shrink-0 text-gold-dark transition-transform duration-200 dark:text-gold",
                      isOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-6 border-t border-border px-5 pt-5 pb-7 sm:px-7">
                        {/* Orthodox Verdict Box */}
                        <div className="rounded-lg bg-burgundy p-5 text-parchment dark:bg-burgundy-dark">
                          <p className="mb-2 text-xs font-semibold text-gold-light">
                            الحسم العقائدي الأرثوذكسي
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
                                className="rounded-md border border-border bg-parchment-deep/35 p-4 sm:p-5 dark:bg-night/60"
                              >
                                <p className="mb-2 flex items-baseline gap-2 font-display text-lg font-bold text-heading">
                                  <span className="text-gold-dark dark:text-gold">
                                    {toArabicDigits(pIdx + 1)}.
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
                            <p className="eyebrow">الشواهد الكتابية المؤيدة</p>
                            <div className="grid gap-4 md:grid-cols-2">
                              {item.keyVerses.map((ref, vIdx) => (
                                <VerseCard key={vIdx} reference={ref} compact />
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Documented Sources */}
                        {item.documentedSources.length > 0 && (
                          <div className="rounded-md border border-border bg-parchment-deep/40 p-4 sm:p-5 dark:bg-night/50">
                            <p className="eyebrow mb-3">
                              المراجع والوثائق الآبائية والكنسية الموثّقة
                            </p>
                            <ul className="list-disc space-y-2 ps-5 text-sm leading-relaxed font-semibold text-foreground marker:text-gold-dark dark:marker:text-gold">
                              {item.documentedSources.map((src, sIdx) => (
                                <li key={sIdx}>{src}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Cross-links */}
                        {((item.episodeIds && item.episodeIds.length > 0) ||
                          (item.chapterIds && item.chapterIds.length > 0)) && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-border pt-3 text-sm">
                            {item.episodeIds?.map((epId) => (
                              <Link
                                key={`c-ep-${epId}`}
                                href={`/course/${epId}`}
                                className="text-link"
                              >
                                شاهد الحلقة {toArabicDigits(epId)}
                              </Link>
                            ))}
                            {item.chapterIds?.map((chId) => (
                              <Link
                                key={`c-ch-${chId}`}
                                href={`/research#chapter-${chId}`}
                                className="text-link"
                              >
                                اقرأ الفصل {toArabicDigits(chId)}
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
