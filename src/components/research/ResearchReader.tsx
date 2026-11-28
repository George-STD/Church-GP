"use client";

import { memo, useDeferredValue, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookMarked,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  List,
  Search,
  Table2,
  X,
} from "lucide-react";
import { renderHighlightedArabic } from "@/components/research/HighlightArabic";
import { VerseCard } from "@/components/ui/VerseCard";
import {
  RESEARCH_CHAPTERS,
  RESEARCH_INTRODUCTION,
  RESEARCH_REFERENCES,
  normalizeArabic,
  searchResearch,
  type ResearchSearchHit,
} from "@/data/research";
import { RESEARCH_PDF_DRIVE_URL } from "@/data/videoLinks";
import { cn, toArabicDigits } from "@/lib/utils";
import type { ResearchChapter, ResearchTable } from "@/types/theophany";

const SUGGESTED_QUERIES = [
  "ملاك الرب",
  "سيناء",
  "العليقة",
  "ملكي صادق",
  "أثناسيوس",
  "البابا شنودة",
  "التجسد",
] as const;

function chapterMatchesExtras(chapter: ResearchChapter, normalizedQuery: string): string[] {
  const extraSectionIds: string[] = [];

  for (const sec of chapter.sections) {
    if (sec.table) {
      const tableText = [
        sec.table.caption ?? "",
        ...sec.table.headers,
        ...sec.table.rows.flat(),
      ].join(" ");
      if (normalizeArabic(tableText).includes(normalizedQuery)) {
        extraSectionIds.push(sec.id);
      }
    }
  }

  return extraSectionIds;
}

function chapterMatchesVerses(chapter: ResearchChapter, normalizedQuery: string): boolean {
  return chapter.keyVerses.some((ref) =>
    normalizeArabic(`${ref.book} ${ref.text ?? ""}`).includes(normalizedQuery),
  );
}

/* ────────────────── Embedded Research Table (e.g. Ch. 12 Sinai vs Horeb) ────────────────── */

function ResearchTableBlock({
  table,
  normalizedQuery,
}: {
  table: ResearchTable;
  normalizedQuery: string;
}) {
  return (
    <div className="my-5 overflow-hidden rounded-lg border border-border bg-surface">
      {table.caption && (
        <div className="flex items-center gap-2 border-b border-border bg-parchment-deep/80 px-4 py-3 dark:bg-night">
          <Table2 className="size-4 shrink-0 text-gold-dark dark:text-gold" />
          <p className="font-display text-base font-bold text-heading">
            {renderHighlightedArabic(table.caption, normalizedQuery)}
          </p>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-border bg-parchment-deep/50 dark:bg-night/80">
              {table.headers.map((header, hIdx) => (
                <th
                  key={hIdx}
                  scope="col"
                  className={cn(
                    "px-4 py-3 text-start font-display text-base font-bold text-heading",
                    hIdx > 0 && "border-s border-border",
                  )}
                >
                  {renderHighlightedArabic(header, normalizedQuery)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={cn(
                  "align-top transition-colors hover:bg-foreground/[0.02]",
                  rIdx % 2 === 1 && "bg-parchment-deep/30 dark:bg-night/45",
                )}
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={cn(
                      "px-4 py-3 leading-relaxed",
                      cIdx === 0 ? "font-bold text-heading" : "text-foreground/90",
                      cIdx > 0 && "border-s border-border",
                    )}
                  >
                    {renderHighlightedArabic(cell, normalizedQuery)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ────────────────── Memoized Chapter Article (prevents scroll lag) ────────────────── */

interface ChapterArticleProps {
  chapter: ResearchChapter;
  matchedSectionIds: string[];
  normalizedQuery: string;
  isSearching: boolean;
}

const ChapterArticle = memo(function ChapterArticle({
  chapter,
  matchedSectionIds,
  normalizedQuery,
  isSearching,
}: ChapterArticleProps) {
  const matchedSet = useMemo(() => new Set(matchedSectionIds), [matchedSectionIds]);
  const [showAllSections, setShowAllSections] = useState(false);

  const visibleSections =
    isSearching && !showAllSections && matchedSet.size > 0 && matchedSet.size < chapter.sections.length
      ? chapter.sections.filter((s) => matchedSet.has(s.id))
      : chapter.sections;

  const hiddenCount = chapter.sections.length - visibleSections.length;

  return (
    <article
      id={`chapter-${chapter.id}`}
      data-toc-section={`chapter-${chapter.id}`}
      className="panel scroll-mt-28 p-5 sm:p-8"
    >
      {/* Chapter Header */}
      <header className="space-y-3 border-b border-border pb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted">
            <span className="font-semibold text-gold-dark dark:text-gold">
              {renderHighlightedArabic(chapter.label, normalizedQuery)}
            </span>
            {" · صفحة "}
            {toArabicDigits(chapter.startPage)}
          </p>

          {chapter.relatedEpisodeIds && chapter.relatedEpisodeIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              {chapter.relatedEpisodeIds.map((epId) => (
                <Link key={epId} href={`/course/${epId}`} className="text-link">
                  الحلقة {toArabicDigits(epId)}
                </Link>
              ))}
            </div>
          )}
        </div>

        <h2 className="font-display text-2xl font-bold leading-snug text-heading sm:text-3xl">
          {renderHighlightedArabic(chapter.title, normalizedQuery)}
        </h2>

        {/* Chapter editorial summary */}
        <p className="border-s-2 border-gold ps-4 text-sm leading-relaxed text-foreground/90">
          {renderHighlightedArabic(chapter.summary, normalizedQuery)}
        </p>

        {/* Keywords */}
        {chapter.keywords.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            {chapter.keywords.map((kw) => (
              <span key={kw} className="tag">
                #{renderHighlightedArabic(kw, normalizedQuery)}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Chapter Sections */}
      <div className="mt-6 space-y-7">
        {visibleSections.map((section) => (
          <section key={section.id} className="space-y-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-heading">
                {renderHighlightedArabic(section.title, normalizedQuery)}
              </h3>
              {section.page && (
                <span className="text-[11px] font-semibold text-muted">
                  ص {toArabicDigits(section.page)}
                </span>
              )}
            </div>

            <div className="space-y-3.5 text-[15.5px] leading-[2.05] text-foreground/90 sm:text-base">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={pIdx}>{renderHighlightedArabic(paragraph, normalizedQuery)}</p>
              ))}
            </div>

            {section.table && (
              <ResearchTableBlock table={section.table} normalizedQuery={normalizedQuery} />
            )}
          </section>
        ))}

        {isSearching && hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setShowAllSections(true)}
            className="btn-secondary cursor-pointer px-3.5 py-1.5 text-xs"
          >
            عرض بقية فقرات الفصل ({toArabicDigits(hiddenCount)} فقرات أخرى)
          </button>
        )}
      </div>

      {/* Key Verses of this Chapter */}
      {chapter.keyVerses.length > 0 && (
        <div className="mt-7 space-y-4 border-t border-border pt-6">
          <p className="eyebrow">الشواهد الكتابية الرئيسية في هذا الفصل</p>
          <div className="grid gap-4 md:grid-cols-2">
            {chapter.keyVerses.map((ref, idx) => (
              <VerseCard
                key={idx}
                reference={ref}
                renderedText={
                  ref.text ? renderHighlightedArabic(ref.text, normalizedQuery) : undefined
                }
                compact
              />
            ))}
          </div>
        </div>
      )}
    </article>
  );
});

/* ──────────────────────── Main Research Reader Component ──────────────────────── */

export function ResearchReader() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const normalizedQuery = useMemo(() => normalizeArabic(deferredQuery), [deferredQuery]);
  const isSearching = normalizedQuery.length > 0;

  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string>("introduction");

  // Combine core searchResearch() with table & verse matches so nothing is missed.
  const searchHits: ResearchSearchHit[] = useMemo(() => {
    if (!normalizedQuery) {
      return RESEARCH_CHAPTERS.map((chapter) => ({
        chapter,
        matchedSectionIds: chapter.sections.map((s) => s.id),
      }));
    }

    const baseHits = searchResearch(deferredQuery);
    const hitMap = new Map<number, ResearchSearchHit>();
    for (const hit of baseHits) {
      const extraSecs = chapterMatchesExtras(hit.chapter, normalizedQuery);
      const mergedIds = Array.from(new Set([...hit.matchedSectionIds, ...extraSecs]));
      hitMap.set(hit.chapter.id, { ...hit, matchedSectionIds: mergedIds });
    }

    for (const chapter of RESEARCH_CHAPTERS) {
      if (hitMap.has(chapter.id)) continue;
      const extraSecs = chapterMatchesExtras(chapter, normalizedQuery);
      const verseMatched = chapterMatchesVerses(chapter, normalizedQuery);
      if (extraSecs.length > 0 || verseMatched) {
        hitMap.set(chapter.id, {
          chapter,
          matchedSectionIds:
            extraSecs.length > 0 ? extraSecs : chapter.sections.map((s) => s.id),
          snippet: chapter.summary,
        });
      }
    }

    return RESEARCH_CHAPTERS.filter((ch) => hitMap.has(ch.id)).map((ch) => hitMap.get(ch.id)!);
  }, [deferredQuery, normalizedQuery]);

  // Check whether Introduction matches an active query
  const introMatches = useMemo(() => {
    if (!normalizedQuery) return true;
    const combined = [
      RESEARCH_INTRODUCTION.title,
      RESEARCH_INTRODUCTION.subtitle,
      ...RESEARCH_INTRODUCTION.paragraphs,
      ...RESEARCH_INTRODUCTION.orthodoxPillars.flatMap((p) => [p.title, p.body]),
    ].join(" ");
    return normalizeArabic(combined).includes(normalizedQuery);
  }, [normalizedQuery]);

  // Lightweight IntersectionObserver to highlight active TOC item while scrolling
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-toc-section]"));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.getAttribute("data-toc-section");
          if (id) setActiveTocId(id);
        }
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 },
    );

    nodes.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [searchHits.length, introMatches]);

  const pdfUrl = RESEARCH_PDF_DRIVE_URL.trim();

  const activeTocLabel = useMemo(() => {
    if (activeTocId === "introduction") return "مقدمة البحث";
    if (activeTocId === "references") return "المراجع الموثقة";
    const match = activeTocId.match(/^chapter-(\d+)$/);
    if (match) {
      const ch = RESEARCH_CHAPTERS.find((c) => c.id === Number(match[1]));
      if (ch) return `${ch.label}: ${ch.title}`;
    }
    return "فهرس البحث";
  }, [activeTocId]);

  const jumpTo = (elementId: string) => {
    setMobileTocOpen(false);
    setActiveTocId(elementId);
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 pb-20 sm:px-6 lg:px-8">
      {/* ─────────────── Top Toolbar: Instant Arabic Search + PDF Download ─────────────── */}
      <section aria-label="أدوات البحث والتحميل" className="panel p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 right-3.5 size-4.5 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث فوراً في ٢٤ فصلاً والآيات وأقوال الآباء (دون الحاجة للتشكيل)..."
              aria-label="البحث الفوري في نصوص البحث"
              className="w-full rounded-md border border-border bg-background py-3 pe-11 ps-11 text-sm text-foreground placeholder:text-muted/80 transition-colors focus:border-gold focus:bg-surface focus:outline-none sm:text-base"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="مسح البحث"
                className="absolute top-1/2 left-3 inline-flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted transition-colors hover:text-heading"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* PDF Download Button wired to RESEARCH_PDF_DRIVE_URL */}
          {pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary shrink-0 py-3"
            >
              <Download className="size-4 text-gold-dark dark:text-gold" />
              <span>تحميل البحث الكامل PDF</span>
              <ExternalLink className="size-3.5 text-muted" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="سيتم إتاحة رابط تحميل PDF قريباً بنعمة الله"
              className="btn-secondary shrink-0 cursor-not-allowed py-3 opacity-60"
            >
              <Download className="size-4" />
              <span>تحميل البحث الكامل PDF (قريباً)</span>
            </button>
          )}
        </div>

        {/* Search suggestions OR Live Result Summary */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
          {isSearching ? (
            <p className="font-bold text-heading">
              نتائج البحث عن «<span className="text-gold-dark dark:text-gold-light">{query}</span>»:{" "}
              <span className="text-gold-dark dark:text-gold">
                {toArabicDigits(searchHits.length)} فصل مطابق
              </span>
              {introMatches && " (بالإضافة إلى مقدمة البحث)"}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="font-semibold text-muted">جرّب البحث عن:</span>
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="tag cursor-pointer transition-colors hover:border-foreground/30 hover:text-heading"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─────────────── Mobile Collapsible TOC Drawer ─────────────── */}
      <div className="sticky top-[4.25rem] z-30 lg:hidden">
        <div className="panel overflow-hidden">
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-start"
          >
            <span className="flex min-w-0 items-center gap-2.5">
              <List className="size-4 shrink-0 text-gold-dark dark:text-gold" />
              <span className="truncate text-sm font-bold text-heading">{activeTocLabel}</span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-muted">
              <span>الفهرس</span>
              <ChevronDown
                className={cn(
                  "size-4 text-gold-dark transition-transform duration-200 dark:text-gold",
                  mobileTocOpen && "rotate-180",
                )}
              />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {mobileTocOpen && (
              <motion.nav
                aria-label="فهرس البحث للجوال"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="max-h-[60vh] overflow-y-auto border-t border-border px-3 py-2"
              >
                <ul className="space-y-1 text-sm">
                  {introMatches && (
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpTo("introduction")}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-start font-semibold transition-colors",
                          activeTocId === "introduction"
                            ? "bg-primary text-primary-foreground"
                            : "text-foreground/85 hover:bg-foreground/[0.04]",
                        )}
                      >
                        <span>مقدمة البحث</span>
                      </button>
                    </li>
                  )}

                  {searchHits.map(({ chapter }) => {
                    const id = `chapter-${chapter.id}`;
                    const active = activeTocId === id;
                    return (
                      <li key={chapter.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(id)}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-start transition-colors",
                            active
                              ? "bg-primary font-bold text-primary-foreground"
                              : "text-foreground/85 hover:bg-foreground/[0.04]",
                          )}
                        >
                          <span className="truncate">
                            <span className="me-1.5 font-display text-xs opacity-80">
                              {toArabicDigits(chapter.id)}.
                            </span>
                            {chapter.title}
                          </span>
                          <span className="shrink-0 text-[11px] opacity-75">
                            ص {toArabicDigits(chapter.startPage)}
                          </span>
                        </button>
                      </li>
                    );
                  })}

                  <li>
                    <button
                      type="button"
                      onClick={() => jumpTo("references")}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-start font-semibold transition-colors",
                        activeTocId === "references"
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/85 hover:bg-foreground/[0.04]",
                      )}
                    >
                      <span>المراجع الموثقة ({toArabicDigits(RESEARCH_REFERENCES.length)})</span>
                    </button>
                  </li>
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ─────────────── Main Grid: Sticky Sidebar TOC + Reading Stream ─────────────── */}
      <div className="grid gap-8 lg:grid-cols-[290px_minmax(0,1fr)] lg:items-start">
        {/* Desktop Sticky Sidebar TOC */}
        <aside className="hidden lg:sticky lg:top-20 lg:block">
          <nav
            aria-label="فهرس فصول البحث"
            className="panel flex max-h-[calc(100vh-6rem)] flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-border bg-parchment-deep/60 px-4 py-3.5 dark:bg-night">
              <span className="flex items-center gap-2 text-sm font-bold text-heading">
                <List className="size-4 text-gold-dark dark:text-gold" />
                <span>فهرس البحث</span>
              </span>
              <span className="text-xs text-muted">
                {toArabicDigits(searchHits.length)} فصل
              </span>
            </div>

            <ul className="flex-1 space-y-1 overflow-y-auto p-2 text-xs">
              {introMatches && (
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo("introduction")}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-start font-bold transition-colors",
                      activeTocId === "introduction"
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground/85 hover:bg-foreground/[0.04] hover:text-heading",
                    )}
                  >
                    <span>مقدمة البحث والأسس الثلاثة</span>
                  </button>
                </li>
              )}

              {searchHits.map(({ chapter, matchedSectionIds }) => {
                const id = `chapter-${chapter.id}`;
                const active = activeTocId === id;
                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(id)}
                      className={cn(
                        "flex w-full cursor-pointer items-start justify-between gap-2 rounded-md px-3 py-2 text-start transition-colors",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-foreground/85 hover:bg-foreground/[0.04] hover:text-heading",
                      )}
                    >
                      <span className="flex min-w-0 items-baseline gap-1.5">
                        <span
                          className={cn(
                            "shrink-0 font-display text-xs font-bold",
                            active ? "text-gold-light" : "text-gold-dark dark:text-gold",
                          )}
                        >
                          {toArabicDigits(chapter.id)}.
                        </span>
                        <span className="line-clamp-2 leading-snug font-semibold">
                          {chapter.title}
                        </span>
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 shrink-0 text-[10px]",
                          active ? "text-gold-light/90" : "text-muted",
                        )}
                      >
                        {isSearching
                          ? `${toArabicDigits(matchedSectionIds.length)} ف`
                          : `ص ${toArabicDigits(chapter.startPage)}`}
                      </span>
                    </button>
                  </li>
                );
              })}

              <li className="border-t border-border pt-1.5">
                <button
                  type="button"
                  onClick={() => jumpTo("references")}
                  className={cn(
                    "flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-start font-bold transition-colors",
                    activeTocId === "references"
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground/85 hover:bg-foreground/[0.04] hover:text-heading",
                  )}
                >
                  <BookMarked
                    className={cn(
                      "size-3.5 shrink-0",
                      activeTocId === "references"
                        ? "text-gold-light"
                        : "text-gold-dark dark:text-gold",
                    )}
                  />
                  <span>المراجع الموثقة ({toArabicDigits(RESEARCH_REFERENCES.length)})</span>
                </button>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main Reading Stream */}
        <div className="min-w-0 space-y-8">
          {/* Empty Search State */}
          {isSearching && searchHits.length === 0 && !introMatches && (
            <div className="panel p-10 text-center">
              <FileText className="mx-auto size-8 text-muted" />
              <h2 className="mt-4 font-display text-2xl font-bold text-heading">
                لم يُعثر على نتائج مطابقة
              </h2>
              <p className="mt-2 text-sm text-muted">
                لا توجد فقرات تطابق «{query}». جرّب كلمة مفتاحية أقصر مثل «ملاك الرب» أو «سيناء» أو
                «أثناسيوس».
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="btn-primary mt-5 cursor-pointer"
              >
                <X className="size-4" />
                <span>إظهار كامل البحث</span>
              </button>
            </div>
          )}

          {/* Research Introduction */}
          {introMatches && (
            <article
              id="introduction"
              data-toc-section="introduction"
              className="panel scroll-mt-28 p-6 sm:p-9"
            >
              <p className="font-display text-base font-bold text-gold-dark sm:text-lg dark:text-gold">
                {RESEARCH_INTRODUCTION.invocation}
              </p>

              <header className="mt-3 space-y-2 border-b border-border pb-5">
                <h2 className="font-display text-3xl font-bold text-heading sm:text-4xl">
                  {renderHighlightedArabic(RESEARCH_INTRODUCTION.title, normalizedQuery)}
                </h2>
                <p className="text-sm text-muted sm:text-base">
                  {renderHighlightedArabic(RESEARCH_INTRODUCTION.subtitle, normalizedQuery)}
                </p>
              </header>

              <div className="mt-6 space-y-4 text-[15.5px] leading-[2.05] text-foreground/90 sm:text-base">
                {RESEARCH_INTRODUCTION.paragraphs.map((p, idx) => (
                  <p key={idx}>{renderHighlightedArabic(p, normalizedQuery)}</p>
                ))}
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-3">
                {RESEARCH_INTRODUCTION.orthodoxPillars.map((pillar) => (
                  <div key={pillar.title} className="border-t-2 border-gold pt-4">
                    <h3 className="font-display text-lg font-bold text-heading">
                      {renderHighlightedArabic(pillar.title, normalizedQuery)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-foreground/85">
                      {renderHighlightedArabic(pillar.body, normalizedQuery)}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          )}

          {/* All Matching Research Chapters */}
          {searchHits.map(({ chapter, matchedSectionIds }) => (
            <ChapterArticle
              key={chapter.id}
              chapter={chapter}
              matchedSectionIds={matchedSectionIds}
              normalizedQuery={normalizedQuery}
              isSearching={isSearching}
            />
          ))}

          {/* ─────────────── Documented References (7 Sources) ─────────────── */}
          <section
            id="references"
            data-toc-section="references"
            className="panel scroll-mt-28 p-6 sm:p-9"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
              <div>
                <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                  المراجع والمصادر الموثّقة
                </h2>
                <p className="mt-1 text-xs text-muted sm:text-sm">
                  المصادر الكتابية والآبائية والكنسية التي استند إليها البحث
                </p>
              </div>
              <span className="text-xs font-semibold text-muted">
                {toArabicDigits(RESEARCH_REFERENCES.length)} مراجع موثّقة
              </span>
            </div>

            <ol className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {RESEARCH_REFERENCES.map((ref) => (
                <li
                  key={ref.id}
                  className="flex items-baseline gap-3.5 rounded-md border border-border bg-parchment-deep/35 p-4 dark:bg-night/60"
                >
                  <span className="shrink-0 font-display text-2xl font-bold text-gold-dark dark:text-gold">
                    {toArabicDigits(ref.id)}
                  </span>
                  <div className="min-w-0 space-y-1">
                    <p className="font-display text-lg font-bold leading-snug text-heading">
                      {renderHighlightedArabic(ref.title, normalizedQuery)}
                    </p>
                    {ref.author && (
                      <p className="text-sm font-semibold text-foreground/85">
                        {renderHighlightedArabic(ref.author, normalizedQuery)}
                      </p>
                    )}
                    {ref.note && (
                      <p className="text-xs text-gold-dark dark:text-gold">{ref.note}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
