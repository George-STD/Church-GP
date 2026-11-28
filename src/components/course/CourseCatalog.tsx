"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Check, CheckCircle2, Circle } from "lucide-react";
import { EPISODES, UNITS, getUnitById } from "@/data/episodes";
import { hasVideoSource } from "@/data/videos";
import { useWatchedEpisodes } from "@/hooks/useWatchedEpisodes";
import { PRESENTER_LABELS, formatBibleRef } from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import type { Unit } from "@/types/theophany";

type UnitFilter = "all" | Unit["id"];

function parseUnitParam(raw: string | null): UnitFilter {
  if (!raw) return "all";
  const num = Number(raw);
  if (num === 1 || num === 2 || num === 3 || num === 4 || num === 5 || num === 6) {
    return num;
  }
  return "all";
}

export function CourseCatalog() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const activeUnit = parseUnitParam(searchParams.get("unit"));

  const { watchedSet, isWatched, toggleWatched, count, total, percentage } = useWatchedEpisodes();

  const selectUnit = (unit: UnitFilter) => {
    const nextUrl = unit === "all" ? "/course" : `/course?unit=${unit}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredEpisodes = useMemo(
    () => (activeUnit === "all" ? EPISODES : EPISODES.filter((ep) => ep.unitId === activeUnit)),
    [activeUnit],
  );

  const selectedUnitObj = activeUnit === "all" ? undefined : getUnitById(activeUnit);

  const unitWatchedCount = useMemo(() => {
    if (!selectedUnitObj) return count;
    return selectedUnitObj.episodeIds.filter((id) => watchedSet.has(id)).length;
  }, [selectedUnitObj, count, watchedSet]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 pb-16 sm:px-6 lg:px-8">
      {/* ─────────────── Overall Progress Bar Card ─────────────── */}
      <section aria-label="تقدمك في الكورس المرئي" className="panel p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="eyebrow">تقدمك في الكورس المرئي</p>
            <p className="font-display text-2xl font-bold text-heading">
              {count === total
                ? "أتممت جميع حلقات الكورس بنعمة الله!"
                : count === 0
                  ? "ابدأ رحلتك في دراسة الظهورات الإلهية"
                  : `أتممت ${toArabicDigits(count)} من ${toArabicDigits(total)} حلقة`}
            </p>
            <p className="text-xs text-muted sm:text-sm">
              يُحفظ تقدمك تلقائياً على هذا الجهاز، ويمكنك تحديد أي حلقة كـ «تمت المشاهدة».
            </p>
          </div>

          <div className="shrink-0 text-end">
            <p className="font-display text-3xl font-bold text-heading">
              {toArabicDigits(percentage)}٪
            </p>
            <p className="text-xs font-semibold text-muted">
              {toArabicDigits(count)} / {toArabicDigits(total)} حلقة
            </p>
          </div>
        </div>

        {/* Thin solid progress bar */}
        <div
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="نسبة إتمام الكورس المرئي"
          className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-border"
        >
          <div
            style={{ width: `${percentage}%` }}
            className="h-full rounded-full bg-primary transition-[width] duration-300 dark:bg-gold"
          />
        </div>
      </section>

      {/* ─────────────── Unit Filter Underline Tabs ─────────────── */}
      <section aria-label="تصفية حسب الوحدة" className="space-y-5">
        <div
          role="tablist"
          aria-label="وحدات الكورس المرئي"
          className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeUnit === "all"}
            onClick={() => selectUnit("all")}
            className={cn(
              "-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-sm font-semibold transition-colors",
              activeUnit === "all"
                ? "border-primary text-heading dark:border-gold"
                : "border-transparent text-muted hover:text-foreground",
            )}
          >
            <span>الكل</span>
            <span className="font-normal text-muted">({toArabicDigits(EPISODES.length)})</span>
          </button>

          {UNITS.map((unit) => {
            const active = activeUnit === unit.id;
            const unitDone = unit.episodeIds.every((id) => watchedSet.has(id));
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectUnit(unit.id)}
                className={cn(
                  "-mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-sm font-semibold transition-colors",
                  active
                    ? "border-primary text-heading dark:border-gold"
                    : "border-transparent text-muted hover:text-foreground",
                )}
              >
                {unitDone && (
                  <Check className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                )}
                <span>{unit.label}</span>
                <span className="font-normal text-muted">
                  ({toArabicDigits(unit.episodeIds.length)})
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Unit Contextual Banner */}
        {selectedUnitObj && (
          <div className="flex flex-col justify-between gap-3 border-s-2 border-gold ps-4 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="eyebrow">{selectedUnitObj.label}</p>
              <h2 className="font-display text-xl font-bold text-heading sm:text-2xl">
                {selectedUnitObj.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted">{selectedUnitObj.description}</p>
            </div>
            <p className="shrink-0 text-sm text-muted">
              تقدم الوحدة:{" "}
              <strong className="font-bold text-heading">
                {toArabicDigits(unitWatchedCount)} / {toArabicDigits(selectedUnitObj.episodeIds.length)}
              </strong>
            </p>
          </div>
        )}
      </section>

      {/* ─────────────── Episode Cards Grid ─────────────── */}
      <section aria-label="قائمة الحلقات المرئية">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEpisodes.map((episode) => {
            const unit = getUnitById(episode.unitId);
            const watched = isWatched(episode.id);
            const hasVideo = hasVideoSource(episode.id);

            const verseSummary =
              episode.keyVerses.length > 0
                ? episode.keyVerses
                    .slice(0, 2)
                    .map((ref) => formatBibleRef(ref))
                    .join(" · ") +
                  (episode.keyVerses.length > 2
                    ? ` (+${toArabicDigits(episode.keyVerses.length - 2)})`
                    : "")
                : "";

            return (
              <article
                key={episode.id}
                className={cn(
                  "panel flex h-full flex-col justify-between p-6 transition-colors",
                  watched
                    ? "border-emerald-600/40 dark:border-emerald-500/40"
                    : "hover:border-foreground/30",
                )}
              >
                <div>
                  {/* Top metadata row */}
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-display text-lg font-bold text-gold-dark dark:text-gold">
                      الحلقة {toArabicDigits(episode.id)}
                      {unit && (
                        <span className="ms-1.5 font-sans text-xs font-normal text-muted">
                          · {unit.label}
                        </span>
                      )}
                    </p>

                    <button
                      type="button"
                      onClick={() => toggleWatched(episode.id)}
                      aria-pressed={watched}
                      aria-label={
                        watched
                          ? `إلغاء تحديد الحلقة ${episode.id} كتمت المشاهدة`
                          : `تحديد الحلقة ${episode.id} كتمت المشاهدة`
                      }
                      title={watched ? "تمت المشاهدة (اضغط للإلغاء)" : "تحديد كـ تمت المشاهدة"}
                      className={cn(
                        "inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-xs font-semibold transition-colors",
                        watched
                          ? "border-emerald-600/40 bg-emerald-600/10 text-emerald-700 hover:bg-emerald-600/15 dark:border-emerald-500/40 dark:text-emerald-300"
                          : "border-border bg-surface text-muted hover:border-foreground/30 hover:text-heading",
                      )}
                    >
                      {watched ? (
                        <>
                          <CheckCircle2 className="size-3.5" />
                          <span>تمت المشاهدة</span>
                        </>
                      ) : (
                        <Circle className="size-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Video status + presenter row */}
                  <p className="mt-2 text-xs text-muted">
                    <span
                      className={
                        hasVideo ? "font-semibold text-emerald-700 dark:text-emerald-400" : undefined
                      }
                    >
                      {hasVideo ? "الفيديو متاح" : "قيد التجهيز"}
                    </span>
                    {episode.presenter && ` · ${PRESENTER_LABELS[episode.presenter]}`}
                  </p>

                  {/* Title & summary */}
                  <Link href={`/course/${episode.id}`} className="mt-3 block space-y-2">
                    <h3 className="font-display text-xl font-bold leading-snug text-heading transition-colors hover:text-burgundy dark:hover:text-gold-light">
                      {episode.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                      {episode.summary}
                    </p>
                  </Link>

                  {/* Key scripture refs as single muted line */}
                  {verseSummary && (
                    <p className="mt-4 text-xs text-muted">{verseSummary}</p>
                  )}
                </div>

                {/* Card footer link */}
                <div className="mt-5 border-t border-border pt-3.5">
                  <Link
                    href={`/course/${episode.id}`}
                    className="block text-sm font-semibold text-heading transition-colors hover:text-burgundy dark:text-gold-light dark:hover:text-gold"
                  >
                    اقرأ الحلقة ←
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
