import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  Church,
  Columns2,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  ListChecks,
  Milestone,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { CopticCross } from "@/components/ui/CopticCross";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { UNITS } from "@/data/episodes";
import { RESEARCH_INTRODUCTION } from "@/data/research";
import { SITE } from "@/lib/site";
import { toArabicDigits } from "@/lib/utils";

const PROJECT_STATS = [
  {
    value: 25,
    label: "حلقة مرئية",
    sublabel: "مقسمة على ٦ وحدات متدرجة مع مراجع كل حلقة",
    href: "/course",
    icon: PlayCircle,
  },
  {
    value: 24,
    label: "فصل بحثي",
    sublabel: "نص البحث الكامل مع البحث الفوري",
    href: "/research",
    icon: BookOpen,
  },
  {
    value: 31,
    label: "محطة زمنية",
    sublabel: "من فجر الخليقة إلى ملء الزمان والتجسد",
    href: "/timeline",
    icon: Milestone,
  },
  {
    value: 7,
    label: "مراجع أساسية موثّقة",
    sublabel: "كتابية وآبائية وطقسية وكنسية أصيلة",
    href: "/research#references",
    icon: BookMarked,
  },
] as const;

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* ───────────────────────── HERO SECTION ───────────────────────── */}
      <section className="relative border-b border-border/80">
        {/* Soft illuminated manuscript halo + delicate Coptic geometric lattice */}
        <div
          aria-hidden="true"
          className="sanctuary-pattern pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(198_146_54/0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgb(25_55_99/0.12),transparent_52%),radial-gradient(ellipse_at_center_left,rgb(139_35_50/0.06),transparent_45%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy & CTAs */}
            <Reveal className="space-y-6 text-center lg:col-span-7 lg:text-start">
              {/* Church & program identity pill */}
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/45 bg-surface/90 px-4 py-1.5 text-xs font-bold text-heading shadow-xs backdrop-blur-xs sm:text-sm">
                <Church className="size-4 text-gold" aria-hidden="true" />
                <span>
                  {SITE.church} — {SITE.location}
                </span>
                <span className="text-gold/60" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 text-crimson dark:text-gold-light">
                  <GraduationCap className="size-3.5" aria-hidden="true" />
                  مشروع تخرج {SITE.program}
                </span>
              </div>

              {/* Liturgical Invocation */}
              <p className="font-display text-base font-bold text-gold-dark sm:text-lg dark:text-gold-light">
                {RESEARCH_INTRODUCTION.invocation}
              </p>

              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-4xl leading-[1.28] font-bold tracking-tight sm:text-5xl lg:text-[3.6rem]">
                  {SITE.title}
                </h1>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">
                  {RESEARCH_INTRODUCTION.subtitle}. رحلة كتابية وآبائية متكاملة تتتبع إعلانات
                  أقنوم الابن الكلمة للآباء والأنبياء من فجر الخليقة وحتى ملء الزمان وسر التجسد
                  الإلهي.
                </p>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2 lg:justify-start">
                <Link href="/course" className="btn-primary group px-7 py-3.5 sm:text-base">
                  <PlayCircle
                    className="size-5 text-gold-light transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>ابدأ الكورس المرئي</span>
                </Link>

                <Link href="/timeline" className="btn-secondary group px-7 py-3.5 sm:text-base">
                  <Milestone
                    className="size-5 text-gold transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>استكشف الخط الزمني</span>
                </Link>
              </div>

              {/* Researchers credit */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-2 text-xs text-muted sm:text-sm lg:justify-start">
                <span>
                  إعداد الباحثَين:{" "}
                  <strong className="font-bold text-foreground">
                    {SITE.researchers.join(" و ")}
                  </strong>
                </span>
                <span className="hidden text-gold/55 sm:inline" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1 font-bold text-gold-dark transition-colors hover:text-heading dark:text-gold-light"
                >
                  <span>تصفح البحث المكتوب</span>
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            {/* Museum-Grade Illuminated Gold Framed Coptic Icon */}
            <Reveal delay={0.12} className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="relative">
                {/* Ambient lapis & burnished-gold aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-lapis/25 via-gold/25 to-crimson/20 opacity-80 blur-2xl dark:opacity-55"
                />

                {/* Outer antique-gold double frame */}
                <div className="relative rounded-[1.85rem] border border-gold/60 bg-surface/95 p-3 shadow-[0_28px_65px_-22px_rgb(15_35_66/0.45)] ring-1 ring-gold/30 sm:p-4 dark:bg-night-elevated/95 dark:shadow-black/70">
                  {/* Corner illuminated filigree brackets */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 size-4 rounded-tr-lg border-t-2 border-r-2 border-gold/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 size-4 rounded-tl-lg border-t-2 border-l-2 border-gold/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 size-4 rounded-br-lg border-r-2 border-b-2 border-gold/80"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 left-2 size-4 rounded-bl-lg border-b-2 border-l-2 border-gold/80"
                  />

                  <figure className="relative overflow-hidden rounded-2xl border border-gold/40 bg-lapis-dark">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src="/images/hero-icon.jpg"
                        alt="أيقونة قبطية تُصوّر الظهورات الإلهية في العهد القديم"
                        fill
                        priority
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 448px, 40vw"
                        className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-lapis-dark/95 via-lapis-dark/50 to-transparent" />
                      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-parchment">
                        <div>
                          <p className="font-display text-sm leading-snug font-bold text-gold-light sm:text-base">
                            «اَلابْنُ الْوَحِيدُ الَّذِي هُوَ فِي حِضْنِ الآبِ هُوَ خَبَّرَ»
                          </p>
                          <p className="mt-0.5 text-[11px] font-medium text-parchment/80">
                            يوحنا ١: ١٨ •{" "}
                            <span dir="ltr" className="text-parchment/70">
                              {SITE.titleEn}
                            </span>
                          </p>
                        </div>
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-crimson text-gold-light shadow-md ring-1 ring-gold/60">
                          <CopticCross className="size-5" />
                        </span>
                      </figcaption>
                    </div>
                  </figure>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────── PROJECT STATS STRIP ─────────────────────── */}
      <section
        aria-label="إحصائيات المشروع"
        className="relative -mt-px border-b border-border/80 bg-surface/70 backdrop-blur-xs"
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {PROJECT_STATS.map(({ value, label, sublabel, href, icon: Icon }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <Link
                  href={href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface/95 p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-3xl font-bold text-heading sm:text-4xl">
                      {toArabicDigits(value)}
                    </span>
                    <span className="flex size-11 items-center justify-center rounded-xl bg-lapis/10 text-lapis ring-1 ring-gold/35 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-lapis group-hover:to-lapis-dark group-hover:text-gold-light dark:bg-gold/12 dark:text-gold-light">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3 space-y-0.5">
                    <p className="text-sm font-bold text-foreground sm:text-base">{label}</p>
                    <p className="text-xs leading-relaxed text-muted">{sublabel}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── الإشكالية اللاهوتية الكبرى + 3 ORTHODOX KEYS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface/85 px-4 py-1 text-xs font-bold tracking-wide text-gold-dark shadow-2xs sm:text-sm dark:text-gold-light">
            <Sparkles className="size-4 text-gold" aria-hidden="true" />
            <span>المدخل اللاهوتي للدراسة</span>
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">الإشكالية اللاهوتية الكبرى</h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            سؤال محوري يبدو في ظاهره متناقضاً، غير أن اللاهوت القبطي الأرثوذكسي يكشف من خلاله
            انسجام العهدين ووحدة التدبير الخلاصي.
          </p>
          <OrnamentDivider className="mx-auto max-w-xs pt-2" />
        </Reveal>

        {/* The Two-Sided Contrast */}
        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Side A: "الله لم يره أحد قط" */}
          <Reveal delay={0.05}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gold/35 bg-gradient-to-br from-lapis via-lapis-dark to-night p-7 text-parchment shadow-xl ring-1 ring-gold/30 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 size-48 rounded-full bg-gold/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 size-40 rounded-full bg-crimson/25 blur-3xl"
              />
              <div className="relative space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-light">
                    <EyeOff className="size-3.5" aria-hidden="true" />
                    الحقيقة الإلهية المطلقة
                  </span>
                  <span className="text-xs text-parchment/65">جوهر اللاهوت غير المنظور</span>
                </div>

                <blockquote className="border-s-2 border-gold/80 ps-4 font-display text-2xl leading-relaxed text-gold-light sm:text-3xl">
                  «اَللهُ لَمْ يَرَهُ أَحَدٌ قَطُّ»
                </blockquote>

                <p className="text-sm leading-loose text-parchment/88 sm:text-base">
                  يعلن الكتاب المقدس بحسم قاطع أن الله «ساكنٌ في نورٍ لا يُدنى منه، الذي لم يره أحد
                  من الناس ولا يقدر أن يراه» (١ تيموثاوس ٦: ١٦)، بل وأكد لكليمه موسى قائلاً: «لا
                  تقدر أن ترى وجهي، لأن الإنسان لا يراني ويعيش» (خروج ٣٣: ٢٠).
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-gold/25 pt-4 text-xs text-gold-light/95">
                <span className="rounded-lg border border-gold/25 bg-white/8 px-2.5 py-1">
                  يوحنا ١: ١٨
                </span>
                <span className="rounded-lg border border-gold/25 bg-white/8 px-2.5 py-1">
                  ١ تيموثاوس ٦: ١٦
                </span>
                <span className="rounded-lg border border-gold/25 bg-white/8 px-2.5 py-1">
                  خروج ٣٣: ٢٠
                </span>
              </div>
            </div>
          </Reveal>

          {/* Side B: Old Testament Theophanies */}
          <Reveal delay={0.12}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gold/50 bg-surface p-7 shadow-md ring-1 ring-gold/15 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-gold/15 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-10 size-36 rounded-full bg-crimson/10 blur-3xl"
              />
              <div className="relative space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-crimson/35 bg-crimson/10 px-3.5 py-1 text-xs font-bold text-crimson dark:border-gold/45 dark:bg-gold/15 dark:text-gold-light">
                    <Eye className="size-3.5" aria-hidden="true" />
                    الظهورات العيانية في العهد القديم
                  </span>
                  <span className="text-xs text-muted">شهادات الآباء والأنبياء</span>
                </div>

                <blockquote className="border-s-2 border-gold ps-4 font-display text-2xl leading-relaxed text-heading sm:text-3xl">
                  «وَجْهاً لِوَجْهٍ» و«فَماً إِلَى فَمٍ»
                </blockquote>

                <p className="text-sm leading-loose text-muted sm:text-base">
                  في المقابل، يزخر العهد القديم بشهادات عيانية صريحة تؤكد أن الله تراءى للآباء
                  والأنبياء وتكلم معهم مباشرةً: إبراهيم عند بلوطات مَمْرا، يعقوب في فنيئيل، موسى في
                  العليقة وسيناء، يشوع، جدعون، منوح، إشعياء، حزقيال، ودانيال!
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-border pt-4 text-xs font-bold text-gold-dark dark:text-gold-light">
                <span className="rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1">
                  تكوين ١٨ و ٣٢
                </span>
                <span className="rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1">
                  خروج ٣ و ٣٣
                </span>
                <span className="rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1">
                  إشعياء ٦
                </span>
                <span className="rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1">
                  حزقيال ١
                </span>
                <span className="rounded-lg border border-gold/30 bg-gold/10 px-2.5 py-1">
                  دانيال ٧
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bridging Question */}
        <Reveal delay={0.16} className="my-10 text-center">
          <div className="mx-auto inline-flex max-w-2xl items-center gap-3 rounded-2xl border border-gold/45 bg-parchment-deep/85 px-6 py-4 shadow-xs ring-1 ring-gold/15 dark:bg-night-elevated">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-lapis/10 text-gold-dark dark:bg-gold/15 dark:text-gold-light">
              <KeyRound className="size-5" aria-hidden="true" />
            </span>
            <p className="font-display text-lg font-bold text-heading sm:text-xl">
              فكيف نوفّق بين هذه الحقيقة الإلهية المطلقة وتلك الظهورات العيانية الواقعية؟
            </p>
          </div>
        </Reveal>

        {/* The 3 Orthodox Theological Keys */}
        <div className="grid gap-6 md:grid-cols-3">
          {RESEARCH_INTRODUCTION.orthodoxPillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={0.08 * index}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-lg sm:p-7">
                {/* Illuminated top trim */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-lapis via-gold to-crimson opacity-85"
                />
                <div className="mb-4 flex items-center justify-between gap-3 pt-1">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark font-display text-xl font-bold text-gold-light shadow-sm ring-1 ring-gold/45 dark:from-primary dark:to-lapis-dark">
                    {toArabicDigits(index + 1)}
                  </span>
                  <span className="rounded-full border border-gold/35 bg-gold/10 px-3 py-0.5 text-xs font-bold text-gold-dark dark:text-gold-light">
                    المفتاح الأرثوذكسي
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-snug text-heading">
                  {pillar.title.replace(/^[١٢٣123]\.\s*/, "")}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.98] text-muted sm:text-[15px]">
                  {pillar.body}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-5 h-0.5 w-12 rounded-full bg-gold/50 transition-all duration-300 group-hover:w-20 group-hover:bg-gold"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ────────────────── 6-UNIT INTERACTIVE COURSE OVERVIEW ────────────────── */}
      <section className="relative border-t border-border/80 bg-parchment-deep/50 py-16 sm:py-24 dark:bg-night-elevated/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-gold-dark dark:text-gold">
                <PlayCircle className="size-4" aria-hidden="true" />
                <span>خريطة الكورس المرئي</span>
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">الوحدات الست للدراسة المرئية</h2>
              <p className="text-base leading-relaxed text-muted">
                مسار تعليمي متدرج يغطي ٢٥ حلقة مرئية موثّقة بالمراجع الخاصة بكل حلقة، من بدء
                الخليقة وحتى التجسد الإلهي. اختر أي وحدة للانتقال مباشرةً إلى حلقاتها.
              </p>
            </div>
            <Link href="/course" className="btn-secondary shrink-0 px-5 py-2.5 text-sm">
              <span>عرض جميع الحلقات ({toArabicDigits(25)})</span>
              <ArrowLeft className="size-4 text-gold" aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {UNITS.map((unit, idx) => {
              const firstEp = unit.episodeIds[0] ?? 1;
              const lastEp = unit.episodeIds[unit.episodeIds.length - 1] ?? firstEp;
              return (
                <Reveal key={unit.id} delay={idx * 0.05}>
                  <Link
                    href={`/course?unit=${unit.id}`}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-lg"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-24 w-24 bg-gradient-to-br from-gold/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/12 px-3 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                          {unit.label}
                        </span>
                        <span className="text-xs font-semibold text-muted">
                          {unit.episodeIds.length === 2
                            ? "حلقتان"
                            : `${toArabicDigits(unit.episodeIds.length)} حلقات`}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-heading transition-colors group-hover:text-lapis-light dark:group-hover:text-gold-light">
                        {unit.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{unit.description}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4 text-xs font-bold">
                      <span className="text-muted">
                        الحلقات {toArabicDigits(firstEp)} – {toArabicDigits(lastEp)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-heading transition-transform group-hover:-translate-x-1 dark:text-gold-light">
                        <span>تصفح الوحدة</span>
                        <ArrowLeft className="size-4 text-gold" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────── EXPLORE MORE: LAB, RESEARCH & QUIZ ────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <Reveal>
            <Link
              href="/comparisons"
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-lg"
            >
              <div className="space-y-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark text-gold-light shadow-sm ring-1 ring-gold/45">
                  <Columns2 className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-heading">
                  المعمل اللاهوتي والمقارنات
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  ٥ مقارنات لاهوتية دقيقة (بين الظهور والتجسد، وبين سيناء وحوريب، وبين ملاك الرب
                  والملاك المخلوق)، إلى جانب إيضاحات عقائدية أرثوذكسية موثّقة حول رئيس الملائكة
                  ميخائيل وملكي صادق.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:text-heading dark:text-gold-light">
                <span>انتقل إلى المقارنات</span>
                <ArrowLeft
                  className="size-4 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.07}>
            <Link
              href="/research"
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-lg"
            >
              <div className="space-y-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark text-gold-light shadow-sm ring-1 ring-gold/45">
                  <BookOpen className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-heading">
                  قارئ البحث الكامل
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  اقرأ الفصول الأربعة والعشرين للبحث المكتوب كاملةً مع فهرس تفاعلي، ومحرك بحث عربي
                  فوري متجاوز للتشكيل عبر النصوص والآيات وأقوال الآباء، وقائمة المراجع الموثّقة.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:text-heading dark:text-gold-light">
                <span>افتح قارئ البحث</span>
                <ArrowLeft
                  className="size-4 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.14}>
            <Link
              href="/quiz"
              className="group flex h-full flex-col justify-between rounded-3xl border border-gold/45 bg-gradient-to-bl from-lapis/[0.06] via-surface to-gold/[0.08] p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-gold/80 hover:shadow-lg dark:from-lapis/25 dark:via-surface dark:to-gold/10"
            >
              <div className="space-y-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-crimson to-lapis text-gold-light shadow-sm ring-1 ring-gold/50">
                  <ListChecks className="size-6" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl font-bold text-heading">
                  اختبر فهمك الأرثوذكسي
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  ١٥ سؤالاً تفاعلياً متدرج الصعوبة حول عقيدة الظهورات الإلهية، مع توضيح أرثوذكسي
                  فوري وشاهد كتابي عقب كل إجابة ومراجعة كاملة للنتائج.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:text-heading dark:text-gold-light">
                <span>ابدأ الاختبار الآن</span>
                <ArrowLeft
                  className="size-4 transition-transform group-hover:-translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
