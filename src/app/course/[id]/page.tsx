import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Library,
  Quote,
  ScrollText,
  Sparkles,
  User,
} from "lucide-react";
import { EpisodeWatchToggle } from "@/components/course/EpisodeWatchToggle";
import { Reveal } from "@/components/motion/Reveal";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { VerseCard } from "@/components/ui/VerseCard";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { EPISODES, getEpisodeById, getUnitById } from "@/data/episodes";
import {
  REFERENCE_CATEGORY_LABELS,
  getEpisodeReferences,
} from "@/data/episodeReferences";
import { getResearchChapterById } from "@/data/research";
import { getVideoById } from "@/data/videos";
import {
  PRESENTER_LABELS,
  THEOPHANY_FORM_LABELS,
  THEOPHANY_FORM_STYLES,
} from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import type { EpisodeId, ReferenceCategory } from "@/types/theophany";

interface EpisodePageProps {
  params: Promise<{ id: string }>;
}

const REFERENCE_CATEGORY_STYLES: Record<ReferenceCategory, string> = {
  biblical:
    "border-gold/50 bg-gold/15 text-gold-dark dark:border-gold/40 dark:bg-gold/15 dark:text-gold-light",
  patristic:
    "border-lapis/35 bg-lapis/10 text-lapis dark:border-sky-400/35 dark:bg-sky-400/12 dark:text-sky-200",
  liturgical:
    "border-crimson/35 bg-crimson/10 text-crimson dark:border-rose-400/35 dark:bg-crimson/25 dark:text-rose-200",
  "church-book":
    "border-emerald-700/30 bg-emerald-600/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300",
};

function parseEpisodeId(raw: string): EpisodeId | undefined {
  const num = Number(raw);
  if (!Number.isInteger(num) || num < 1 || num > EPISODES.length) return undefined;
  return num as EpisodeId;
}

export function generateStaticParams() {
  return EPISODES.map((ep) => ({ id: String(ep.id) }));
}

export async function generateMetadata({ params }: EpisodePageProps): Promise<Metadata> {
  const { id } = await params;
  const epId = parseEpisodeId(id);
  const episode = epId ? getEpisodeById(epId) : undefined;

  if (!episode) {
    return { title: "الحلقة غير موجودة" };
  }

  return {
    title: `الحلقة ${toArabicDigits(episode.id)}: ${episode.title}`,
    description: episode.summary,
  };
}

export default async function EpisodeDetailPage({ params }: EpisodePageProps) {
  const { id } = await params;
  const epId = parseEpisodeId(id);
  const episode = epId ? getEpisodeById(epId) : undefined;

  if (!episode) {
    notFound();
  }

  const unit = getUnitById(episode.unitId);
  const video = getVideoById(episode.id);
  const episodeReferences = getEpisodeReferences(episode.id);
  const prevEpisode =
    episode.id > 1 ? getEpisodeById((episode.id - 1) as EpisodeId) : undefined;
  const nextEpisode =
    episode.id < EPISODES.length ? getEpisodeById((episode.id + 1) as EpisodeId) : undefined;
  const prevUnit = prevEpisode ? getUnitById(prevEpisode.unitId) : undefined;
  const nextUnit = nextEpisode ? getUnitById(nextEpisode.unitId) : undefined;

  const relatedChapters = (episode.relatedChapterIds ?? [])
    .map((chId) => getResearchChapterById(chId))
    .filter((ch): ch is NonNullable<typeof ch> => Boolean(ch));

  return (
    <article className="mx-auto max-w-6xl px-4 pt-8 pb-16 sm:px-6 sm:pt-12 lg:px-8">
      {/* ─────────────── Breadcrumb ─────────────── */}
      <nav
        aria-label="مسار التنقل"
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold text-muted sm:text-sm"
      >
        <Link
          href="/course"
          className="inline-flex items-center gap-1.5 text-heading transition-colors hover:text-gold-dark dark:text-gold-light"
        >
          <ArrowRight className="size-4" aria-hidden="true" />
          <span>العودة إلى الكورس المرئي</span>
        </Link>
        {unit && (
          <>
            <span className="text-gold/55" aria-hidden="true">
              /
            </span>
            <Link href={`/course?unit=${unit.id}`} className="transition-colors hover:text-heading">
              {unit.label}: {unit.title}
            </Link>
          </>
        )}
      </nav>

      {/* ─────────────── Episode Header ─────────────── */}
      <Reveal className="space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-xl bg-gradient-to-l from-lapis to-lapis-light px-3.5 py-1 font-display text-sm font-bold text-gold-light shadow-xs ring-1 ring-gold/45 dark:from-primary dark:to-lapis-light">
            الحلقة {toArabicDigits(episode.id)} من {toArabicDigits(EPISODES.length)}
          </span>

          {unit && (
            <Link
              href={`/course?unit=${unit.id}`}
              className="inline-flex items-center rounded-full border border-gold/45 bg-gold/12 px-3 py-1 text-xs font-bold text-gold-dark transition-colors hover:bg-gold/20 dark:text-gold-light"
            >
              {unit.label}
            </Link>
          )}

          {episode.presenter && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
              <User className="size-3.5 text-gold" aria-hidden="true" />
              <span>إعداد وتقديم: {PRESENTER_LABELS[episode.presenter]}</span>
            </span>
          )}

          {episodeReferences.length > 0 && (
            <a
              href="#episode-references"
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-surface px-3 py-1 text-xs font-bold text-heading transition-colors hover:border-gold hover:bg-gold/10 dark:text-gold-light"
            >
              <Library className="size-3.5 text-gold" aria-hidden="true" />
              <span>مراجع الحلقة ({toArabicDigits(episodeReferences.length)})</span>
            </a>
          )}
        </div>

        <h1 className="text-3xl font-bold leading-snug sm:text-4xl lg:text-[2.65rem]">
          {episode.title}
        </h1>

        {episode.forms && episode.forms.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {episode.forms.map((form) => (
              <span
                key={form}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-bold",
                  THEOPHANY_FORM_STYLES[form],
                )}
              >
                {THEOPHANY_FORM_LABELS[form]}
              </span>
            ))}
          </div>
        )}

        <EpisodeWatchToggle episodeId={episode.id} className="pt-1" />
      </Reveal>

      {/* ─────────────── Video Player (no transform ancestor so Cinema Fullscreen works on iOS Safari) ─────────────── */}
      <div className="mt-8">
        <VideoPlayer
          sourceType={video.sourceType}
          sourceId={video.sourceId}
          aspectRatio={video.aspectRatio}
          section={video.section}
          title={`الحلقة ${toArabicDigits(episode.id)} — ${episode.title}`}
          showCaption
        />
      </div>

      {/* ─────────────── Main Content + Companion Sidebar ─────────────── */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Reading & Theological Analysis Column */}
        <div className="space-y-8 lg:col-span-8">
          {/* Editorial Summary */}
          <Reveal>
            <section className="rounded-3xl border border-gold/45 bg-parchment-deep/60 p-6 shadow-xs sm:p-7 dark:bg-night-elevated/85">
              <div className="mb-3 flex items-center gap-2 text-sm font-bold text-gold-dark dark:text-gold-light">
                <Sparkles className="size-4 text-gold" aria-hidden="true" />
                <span>ملخص الحلقة</span>
              </div>
              <p className="text-base leading-[1.95] font-medium text-foreground sm:text-lg">
                {episode.summary}
              </p>
            </section>
          </Reveal>

          {/* Episode Content Paragraphs */}
          {episode.content.length > 0 && (
            <Reveal delay={0.06}>
              <section className="rounded-3xl border border-border bg-surface p-6 shadow-xs sm:p-8">
                <div className="mb-5 flex items-center gap-2.5 border-b border-border/80 pb-4">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-lapis/10 text-lapis ring-1 ring-gold/35 dark:bg-gold/12 dark:text-gold-light">
                    <FileText className="size-4.5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-2xl font-bold">الشرح والتأمل اللاهوتي</h2>
                </div>

                <div className="space-y-5 text-[15.5px] leading-[2.05] text-foreground/90 sm:text-base">
                  {episode.content.map((paragraph, idx) => {
                    const looksPatristic =
                      paragraph.includes("القديس") ||
                      paragraph.includes("البابا") ||
                      paragraph.includes("الأنبا") ||
                      paragraph.includes("الآباء") ||
                      paragraph.includes("«");

                    return (
                      <p
                        key={idx}
                        className={cn(
                          looksPatristic &&
                            "rounded-2xl border border-gold/30 border-s-[3.5px] border-s-gold bg-gold/[0.05] px-4 py-3.5 dark:bg-gold/[0.07]",
                        )}
                      >
                        {paragraph}
                      </p>
                    );
                  })}
                </div>
              </section>
            </Reveal>
          )}

          {/* Patristic & Theological Highlights */}
          {episode.theologicalPoints && episode.theologicalPoints.length > 0 && (
            <Reveal delay={0.1}>
              <section className="rounded-3xl border border-gold/45 bg-surface p-6 shadow-xs sm:p-8">
                <div className="mb-5 flex items-center gap-2.5 border-b border-border/80 pb-4">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-lapis to-lapis-dark text-gold-light shadow-xs ring-1 ring-gold/45">
                    <Quote className="size-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-bold">
                      أبرز النقاط اللاهوتية والآبائية
                    </h2>
                    <p className="text-xs text-muted">
                      خلاصة العقيدة القبطية الأرثوذكسية المستخلصة من هذه الحلقة
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {episode.theologicalPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3.5 rounded-2xl border border-border/80 bg-parchment-deep/45 p-4 dark:bg-night/65"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-lapis-dark font-display text-xs font-bold text-gold-light ring-1 ring-gold/40">
                        {toArabicDigits(idx + 1)}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/95 sm:text-[15px]">
                        {point}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}
        </div>

        {/* Companion Sidebar: Bible Verses & Related Research Chapters */}
        <aside className="space-y-6 lg:sticky lg:top-22 lg:col-span-4">
          {episode.keyVerses.length > 0 && (
            <Reveal delay={0.08}>
              <section className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <BookOpen className="size-4.5 text-gold" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold">الشواهد الكتابية</h2>
                </div>
                <div className="space-y-3.5">
                  {episode.keyVerses.map((ref, idx) => (
                    <VerseCard key={idx} reference={ref} compact />
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {relatedChapters.length > 0 && (
            <Reveal delay={0.12}>
              <section className="rounded-3xl border border-border bg-surface p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex items-center gap-2">
                  <BookMarked className="size-4.5 text-gold" aria-hidden="true" />
                  <h2 className="font-display text-xl font-bold">فصول البحث المرتبطة</h2>
                </div>
                <div className="space-y-2.5">
                  {relatedChapters.map((ch) => (
                    <Link
                      key={ch.id}
                      href={`/research#chapter-${ch.id}`}
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-border/80 bg-parchment-deep/45 p-3.5 transition-all hover:border-gold/75 hover:bg-gold/10 dark:bg-night/65"
                    >
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-gold-dark dark:text-gold">
                          {ch.label} • ص {toArabicDigits(ch.startPage)}
                        </p>
                        <p className="text-sm font-bold text-heading transition-colors group-hover:text-lapis-light dark:group-hover:text-gold-light">
                          {ch.title}
                        </p>
                      </div>
                      <ChevronLeft
                        className="mt-1 size-4 shrink-0 text-gold transition-transform group-hover:-translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>
          )}
        </aside>
      </div>

      {/* ─────────────── Per-Video Documented References Section ─────────────── */}
      {episodeReferences.length > 0 && (
        <Reveal delay={0.12} className="mt-12">
          <section
            id="episode-references"
            aria-labelledby="episode-references-heading"
            className="relative scroll-mt-24 overflow-hidden rounded-3xl border border-gold/50 bg-surface p-6 shadow-sm sm:p-8"
          >
            {/* Illuminated top trim */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-lapis via-gold to-crimson"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-14 -left-14 size-44 rounded-full bg-gold/10 blur-3xl"
            />

            <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark text-gold-light shadow-sm ring-1 ring-gold/45">
                  <Library className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="episode-references-heading"
                    className="font-display text-2xl font-bold text-heading sm:text-3xl"
                  >
                    المراجع والمصادر الموثّقة لهذه الحلقة
                  </h2>
                  <p className="mt-0.5 text-xs text-muted sm:text-sm">
                    المصادر الكتابية والآبائية والليتورجية والكنسية التي استند إليها فيديو الحلقة{" "}
                    {toArabicDigits(episode.id)}
                  </p>
                </div>
              </div>

              <span className="rounded-full border border-gold/45 bg-gold/12 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                {toArabicDigits(episodeReferences.length)} مراجع موثّقة
              </span>
            </div>

            <ol className="relative mt-6 grid gap-4 md:grid-cols-2">
              {episodeReferences.map((ref, idx) => (
                <li
                  key={`${ref.category}-${idx}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-border/85 bg-parchment-deep/40 p-4 transition-colors hover:border-gold/65 dark:bg-night/65"
                >
                  <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-lapis to-lapis-dark font-display text-sm font-bold text-gold-light ring-1 ring-gold/40">
                    {toArabicDigits(idx + 1)}
                  </span>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold",
                        REFERENCE_CATEGORY_STYLES[ref.category],
                      )}
                    >
                      <ScrollText className="size-3 shrink-0" aria-hidden="true" />
                      <span>{REFERENCE_CATEGORY_LABELS[ref.category]}</span>
                    </span>

                    <p className="font-display text-lg font-bold leading-snug text-heading">
                      {ref.title}
                    </p>

                    {ref.author && (
                      <p className="text-xs font-bold text-foreground/85 sm:text-sm">
                        {ref.author}
                      </p>
                    )}

                    {ref.details && (
                      <p className="text-xs leading-relaxed text-muted sm:text-[13px]">
                        {ref.details}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>

            <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4 text-xs sm:text-sm">
              <p className="text-muted">
                جميع المراجع مستمدة من البحث الموثّق لمشروع تخرج إعداد خدام.
              </p>
              <Link
                href="/research#references"
                className="inline-flex items-center gap-1.5 font-bold text-gold-dark transition-colors hover:text-heading dark:text-gold-light"
              >
                <span>قائمة مراجع البحث الكاملة</span>
                <ArrowLeft className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>
        </Reveal>
      )}

      {/* ─────────────── Previous / Next Episode Navigation ─────────────── */}
      <OrnamentDivider className="my-12" />

      <nav aria-label="التنقل بين الحلقات" className="grid gap-4 sm:grid-cols-2">
        {prevEpisode ? (
          <Link
            href={`/course/${prevEpisode.id}`}
            className="group flex items-center gap-4 rounded-3xl border border-border bg-surface p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold/75 hover:shadow-md"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-parchment-deep text-heading transition-colors group-hover:bg-primary group-hover:text-gold-light dark:bg-night">
              <ChevronRight className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-gold-dark dark:text-gold">
                الحلقة السابقة • الحلقة {toArabicDigits(prevEpisode.id)}
              </p>
              <p className="truncate font-display text-lg font-bold text-heading">
                {prevEpisode.title}
              </p>
              {prevUnit && <p className="truncate text-xs text-muted">{prevUnit.label}</p>}
            </div>
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextEpisode ? (
          <Link
            href={`/course/${nextEpisode.id}`}
            className="group flex items-center justify-end gap-4 rounded-3xl border border-border bg-surface p-5 text-end shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold/75 hover:shadow-md"
          >
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-gold-dark dark:text-gold">
                الحلقة التالية • الحلقة {toArabicDigits(nextEpisode.id)}
              </p>
              <p className="truncate font-display text-lg font-bold text-heading">
                {nextEpisode.title}
              </p>
              {nextUnit && <p className="truncate text-xs text-muted">{nextUnit.label}</p>}
            </div>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-parchment-deep text-heading transition-colors group-hover:bg-primary group-hover:text-gold-light dark:bg-night">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <Link
            href="/timeline"
            className="group flex items-center justify-end gap-4 rounded-3xl border border-gold/50 bg-gradient-to-l from-lapis to-lapis-light p-5 text-end text-primary-foreground shadow-md transition-all hover:-translate-y-0.5 hover:shadow-lg"
          >
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-gold-light">ختام الكورس المرئي</p>
              <p className="font-display text-lg font-bold text-white">
                استكشف الخط الزمني الكامل للظهورات
              </p>
            </div>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-gold-light ring-1 ring-gold/45">
              <ChevronLeft className="size-5" aria-hidden="true" />
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
