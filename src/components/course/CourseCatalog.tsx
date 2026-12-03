"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Library,
  PlayCircle,
  User,
} from "lucide-react";
import { EPISODES, UNITS, getUnitById } from "@/data/episodes";
import { getEpisodeReferences } from "@/data/episodeReferences";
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
      <section
        aria-label="تقدمك في الكورس المرئي"
        className="relative overflow-hidden rounded-3xl border border-gold/45 bg-surface p-6 shadow-xs sm:p-7"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-gold/[0.09] via-transparent to-lapis/[0.06]"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-bold text-gold-dark dark:text-gold-light">
              <Award className="size-4 text-gold" aria-hidden="true" />
              <span>تقدمك في الكورس المرئي</span>
            </div>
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

          <div className="flex shrink-0 items-center gap-4">
            <div className="text-end">
              <p className="font-display text-3xl font-bold text-heading">
                {toArabicDigits(percentage)}٪
              </p>
              <p className="text-xs font-semibold text-muted">
                {toArabicDigits(count)} / {toArabicDigits(total)} حلقة
              </p>
            </div>
          </div>
        </div>

        {/* Animated gradient progress bar */}
        <div
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="نسبة إتمام الكورس المرئي"
          className="relative mt-5 h-3 w-full overflow-hidden rounded-full bg-parchment-deep ring-1 ring-border dark:bg-night"
        >
          <motion.div
            initial={false}
            animate={{ width: `${percentage}%` }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
            className="h-full rounded-full bg-gradient-to-l from-gold via-gold-light to-lapis"
          />
        </div>
      </section>

      {/* ─────────────── Unit Filter Pill Tabs ─────────────── */}
      <section aria-label="تصفية حسب الوحدة" className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold text-muted sm:text-sm">
          <Layers className="size-4 text-gold" aria-hidden="true" />
          <span>اختر الوحدة الدراسية:</span>
        </div>

        <div
          role="tablist"
          aria-label="وحدات الكورس المرئي"
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeUnit === "all"}
            onClick={() => selectUnit("all")}
            className={cn(
              "relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors",
              activeUnit === "all"
                ? "border-gold/55 text-primary-foreground"
                : "border-border bg-surface text-foreground/85 hover:border-gold/65 hover:text-heading",
            )}
          >
            {activeUnit === "all" && (
              <motion.span
                layoutId="course-unit-pill"
                className="absolute inset-0 -z-10 rounded-full bg-gradient-to-l from-lapis to-lapis-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
              />
            )}
            <span>الكل</span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs",
                activeUnit === "all"
                  ? "bg-white/15 text-gold-light"
                  : "bg-parchment-deep text-muted dark:bg-night",
              )}
            >
              {toArabicDigits(EPISODES.length)}
            </span>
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
                  "relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                  active
                    ? "border-gold/55 text-primary-foreground"
                    : "border-border bg-surface text-foreground/85 hover:border-gold/65 hover:text-heading",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="course-unit-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-l from-lapis to-lapis-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span>{unit.label}</span>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs",
                    active
                      ? "bg-white/15 text-gold-light"
                      : "bg-parchment-deep text-muted dark:bg-night",
                  )}
                >
                  {unitDone && <Check className="size-3 text-emerald-400" aria-hidden="true" />}
                  {toArabicDigits(unit.episodeIds.length)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Unit Contextual Banner */}
        {selectedUnitObj && (
          <motion.div
            key={selectedUnitObj.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-gold/40 bg-parchment-deep/65 px-5 py-4 sm:flex-row sm:items-center dark:bg-night-elevated/85"
          >
            <div className="space-y-1">
              <p className="text-xs font-bold text-gold-dark dark:text-gold">
                {selectedUnitObj.label}
              </p>
              <h2 className="font-display text-xl font-bold text-heading sm:text-2xl">
                {selectedUnitObj.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted">{selectedUnitObj.description}</p>
            </div>
            <div className="shrink-0 rounded-xl border border-gold/35 bg-surface px-4 py-2.5 text-center shadow-2xs">
              <p className="text-xs text-muted">تقدم الوحدة</p>
              <p className="font-display text-lg font-bold text-heading">
                {toArabicDigits(unitWatchedCount)} / {toArabicDigits(selectedUnitObj.episodeIds.length)}
              </p>
            </div>
          </motion.div>
        )}
      </section>

      {/* ─────────────── Episode Cards Grid ─────────────── */}
      <section aria-label="قائمة الحلقات المرئية">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEpisodes.map((episode) => {
            const unit = getUnitById(episode.unitId);
            const watched = isWatched(episode.id);
            const hasVideo = hasVideoSource(episode.id);
            const refCount = getEpisodeReferences(episode.id).length;

            return (
              <motion.article
                key={episode.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className={cn(
                  "group relative flex h-full flex-col justify-between rounded-3xl border bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg",
                  watched
                    ? "border-emerald-600/40 ring-1 ring-emerald-500/15 hover:border-emerald-600/65 dark:border-emerald-500/35"
                    : "border-border hover:border-gold/75",
                )}
              >
                <div>
                  {/* Top metadata row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center justify-center rounded-xl bg-gradient-to-l from-lapis to-lapis-light px-3 py-1 font-display text-sm font-bold text-gold-light shadow-xs ring-1 ring-gold/40 dark:from-primary dark:to-lapis-light">
                        الحلقة {toArabicDigits(episode.id)}
                      </span>
                      {unit && (
                        <span className="rounded-full border border-border bg-parchment-deep/75 px-2.5 py-1 text-[11px] font-bold text-muted dark:bg-night">
                          {unit.label}
                        </span>
                      )}
                    </div>

                    {/* Quick "تمت المشاهدة" checkmark toggle */}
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
                        "inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-all",
                        watched
                          ? "border-emerald-600/45 bg-emerald-600/12 text-emerald-700 hover:bg-emerald-600/20 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "border-border bg-surface text-muted hover:border-gold hover:text-heading",
                      )}
                    >
                      {watched ? (
                        <>
                          <CheckCircle2 className="size-3.5" aria-hidden="true" />
                          <span>تمت المشاهدة</span>
                        </>
                      ) : (
                        <Circle className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Video status + presenter + references count row */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-semibold",
                        hasVideo
                          ? "bg-emerald-600/12 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-gold/15 text-gold-dark dark:bg-gold/15 dark:text-gold-light",
                      )}
                    >
                      {hasVideo ? (
                        <>
                          <PlayCircle className="size-3.5" aria-hidden="true" />
                          <span>الفيديو متاح</span>
                        </>
                      ) : (
                        <>
                          <Clock className="size-3.5" aria-hidden="true" />
                          <span>قيد التجهيز</span>
                        </>
                      )}
                    </span>

                    {refCount > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-parchment-deep/55 px-2.5 py-0.5 font-semibold text-muted dark:bg-night/80">
                        <Library className="size-3 text-gold" aria-hidden="true" />
                        <span>{toArabicDigits(refCount)} مراجع</span>
                      </span>
                    )}

                    {episode.presenter && (
                      <span className="inline-flex items-center gap-1 text-muted">
                        <User className="size-3 text-gold" aria-hidden="true" />
                        <span>{PRESENTER_LABELS[episode.presenter]}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & summary */}
                  <Link href={`/course/${episode.id}`} className="mt-4 block space-y-2.5">
                    <h3 className="font-display text-xl font-bold leading-snug text-heading transition-colors group-hover:text-lapis-light dark:group-hover:text-gold-light">
                      {episode.title}
                    </h3>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted">
                      {episode.summary}
                    </p>
                  </Link>

                  {/* Key scripture tags */}
                  {episode.keyVerses.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {episode.keyVerses.slice(0, 2).map((ref, idx) => (
                        <span
                          key={`${episode.id}-ref-${idx}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-parchment-deep/55 px-2.5 py-1 text-[11px] font-semibold text-gold-dark dark:bg-night/80 dark:text-gold-light"
                        >
                          <BookOpen className="size-3 shrink-0" aria-hidden="true" />
                          <span>{formatBibleRef(ref)}</span>
                        </span>
                      ))}
                      {episode.keyVerses.length > 2 && (
                        <span className="rounded-lg bg-parchment-deep/55 px-2 py-1 text-[11px] font-semibold text-muted dark:bg-night/80">
                          +{toArabicDigits(episode.keyVerses.length - 2)}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Card footer link */}
                <div className="mt-6 border-t border-border/75 pt-4">
                  <Link
                    href={`/course/${episode.id}`}
                    className="flex items-center justify-between text-sm font-bold text-heading transition-colors hover:text-lapis-light dark:text-gold-light dark:hover:text-gold"
                  >
                    <span>افتح الحلقة والمراجع</span>
                    <ArrowLeft
                      className="size-4 text-gold transition-transform group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
