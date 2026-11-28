import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { EpisodeWatchToggle } from "@/components/course/EpisodeWatchToggle";
import { Reveal } from "@/components/motion/Reveal";
import { VerseCard } from "@/components/ui/VerseCard";
import { VideoPlayer } from "@/components/video/VideoPlayer";
import { EPISODES, getEpisodeById, getUnitById } from "@/data/episodes";
import { getResearchChapterById } from "@/data/research";
import { getVideoById } from "@/data/videos";
import { PRESENTER_LABELS, THEOPHANY_FORM_LABELS } from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import type { EpisodeId } from "@/types/theophany";

interface EpisodePageProps {
  params: Promise<{ id: string }>;
}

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
        className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-muted sm:text-sm"
      >
        <Link
          href="/course"
          className="inline-flex items-center gap-1.5 text-heading transition-colors hover:text-gold-dark dark:text-gold-light"
        >
          <ArrowRight className="size-4" />
          <span>العودة إلى الكورس المرئي</span>
        </Link>
        {unit && (
          <>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <Link href={`/course?unit=${unit.id}`} className="transition-colors hover:text-heading">
              {unit.label}: {unit.title}
            </Link>
          </>
        )}
      </nav>

      {/* ─────────────── Episode Header ─────────────── */}
      <Reveal className="space-y-4">
        <p className="text-sm text-muted">
          <span className="font-semibold text-gold-dark dark:text-gold">
            الحلقة {toArabicDigits(episode.id)} من {toArabicDigits(EPISODES.length)}
          </span>
          {unit && (
            <>
              {" · "}
              <Link href={`/course?unit=${unit.id}`} className="text-link">
                {unit.label}
              </Link>
            </>
          )}
          {episode.presenter && ` · إعداد وتقديم: ${PRESENTER_LABELS[episode.presenter]}`}
        </p>

        <h1 className="text-3xl font-bold leading-snug sm:text-4xl lg:text-[2.65rem]">
          {episode.title}
        </h1>

        {episode.forms && episode.forms.length > 0 && (
          <p className="text-sm text-muted">
            الهيئة:{" "}
            {episode.forms.map((form) => THEOPHANY_FORM_LABELS[form]).join("، ")}
          </p>
        )}

        <EpisodeWatchToggle episodeId={episode.id} className="pt-1" />
      </Reveal>

      {/* ─────────────── Video Player ─────────────── */}
      <Reveal delay={0.08} className="mt-8">
        <VideoPlayer
          sourceType={video.sourceType}
          sourceId={video.sourceId}
          aspectRatio={video.aspectRatio}
          section={video.section}
          title={`الحلقة ${toArabicDigits(episode.id)} — ${episode.title}`}
          showCaption
        />
      </Reveal>

      {/* ─────────────── Main Content + Companion Sidebar ─────────────── */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Reading & Theological Analysis Column */}
        <div className="space-y-10 lg:col-span-8">
          {/* Editorial Summary */}
          <Reveal>
            <p className="border-s-2 border-gold ps-5 text-lg leading-[1.95] text-foreground">
              {episode.summary}
            </p>
          </Reveal>

          {/* Episode Content Paragraphs */}
          {episode.content.length > 0 && (
            <Reveal delay={0.06}>
              <section className="space-y-5">
                <h2 className="border-b border-border pb-3 font-display text-2xl font-bold">
                  الشرح والتأمل اللاهوتي
                </h2>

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
                          looksPatristic && "border-s-2 border-gold/60 ps-4",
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
              <section className="space-y-4 border-t border-border pt-8">
                <div className="space-y-1">
                  <h2 className="font-display text-2xl font-bold">
                    أبرز النقاط اللاهوتية والآبائية
                  </h2>
                  <p className="text-xs text-muted">
                    خلاصة العقيدة القبطية الأرثوذكسية المستخلصة من هذه الحلقة
                  </p>
                </div>

                <ol className="divide-y divide-border">
                  {episode.theologicalPoints.map((point, idx) => (
                    <li key={idx} className="flex items-baseline gap-4 py-4">
                      <span className="shrink-0 font-display text-2xl font-bold text-gold-dark dark:text-gold">
                        {toArabicDigits(idx + 1)}
                      </span>
                      <p className="text-sm leading-relaxed text-foreground/95 sm:text-[15px]">
                        {point}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </Reveal>
          )}
        </div>

        {/* Companion Sidebar: Bible Verses & Related Research Chapters */}
        <aside className="space-y-6 lg:sticky lg:top-22 lg:col-span-4">
          {episode.keyVerses.length > 0 && (
            <Reveal delay={0.08}>
              <section className="panel p-5 sm:p-6">
                <h2 className="mb-4 font-display text-xl font-bold">الشواهد الكتابية</h2>
                <div className="space-y-4">
                  {episode.keyVerses.map((ref, idx) => (
                    <VerseCard key={idx} reference={ref} compact />
                  ))}
                </div>
              </section>
            </Reveal>
          )}

          {relatedChapters.length > 0 && (
            <Reveal delay={0.12}>
              <section className="panel p-5 sm:p-6">
                <h2 className="mb-4 font-display text-xl font-bold">فصول البحث المرتبطة</h2>
                <div className="divide-y divide-border">
                  {relatedChapters.map((ch) => (
                    <Link
                      key={ch.id}
                      href={`/research#chapter-${ch.id}`}
                      className="block py-3 transition-colors first:pt-0 last:pb-0 hover:text-burgundy dark:hover:text-gold-light"
                    >
                      <p className="text-xs text-muted">
                        {ch.label} · ص {toArabicDigits(ch.startPage)}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-heading">{ch.title}</p>
                    </Link>
                  ))}
                </div>
              </section>
            </Reveal>
          )}
        </aside>
      </div>

      {/* ─────────────── Previous / Next Episode Navigation ─────────────── */}
      <div className="my-12 border-t border-border" />

      <nav aria-label="التنقل بين الحلقات" className="grid gap-4 sm:grid-cols-2">
        {prevEpisode ? (
          <Link
            href={`/course/${prevEpisode.id}`}
            className="panel block p-5 transition-colors hover:border-foreground/30"
          >
            <p className="text-xs font-semibold text-gold-dark dark:text-gold">
              → الحلقة السابقة · الحلقة {toArabicDigits(prevEpisode.id)}
            </p>
            <p className="mt-1 truncate font-display text-lg font-bold text-heading">
              {prevEpisode.title}
            </p>
            {prevUnit && <p className="mt-0.5 truncate text-xs text-muted">{prevUnit.label}</p>}
          </Link>
        ) : (
          <div className="hidden sm:block" />
        )}

        {nextEpisode ? (
          <Link
            href={`/course/${nextEpisode.id}`}
            className="panel block p-5 text-end transition-colors hover:border-foreground/30"
          >
            <p className="text-xs font-semibold text-gold-dark dark:text-gold">
              الحلقة التالية · الحلقة {toArabicDigits(nextEpisode.id)} ←
            </p>
            <p className="mt-1 truncate font-display text-lg font-bold text-heading">
              {nextEpisode.title}
            </p>
            {nextUnit && <p className="mt-0.5 truncate text-xs text-muted">{nextUnit.label}</p>}
          </Link>
        ) : (
          <Link
            href="/timeline"
            className="panel block p-5 text-end transition-colors hover:border-foreground/30"
          >
            <p className="text-xs font-semibold text-gold-dark dark:text-gold">
              ختام الكورس المرئي ←
            </p>
            <p className="mt-1 font-display text-lg font-bold text-heading">
              استكشف الخط الزمني الكامل للظهورات
            </p>
          </Link>
        )}
      </nav>
    </article>
  );
}
