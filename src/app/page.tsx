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
    value: 27,
    label: "حلقة مرئية",
    sublabel: "مقسمة على ٦ وحدات متدرجة",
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
    sublabel: "من فجر الخليقة إلى التجسد",
    href: "/timeline",
    icon: Milestone,
  },
  {
    value: 7,
    label: "مراجع موثقة",
    sublabel: "كتابية وآبائية وكنسية أصيلة",
    href: "/research#references",
    icon: BookMarked,
  },
] as const;

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* ───────────────────────── HERO SECTION ───────────────────────── */}
      <section className="relative border-b border-border/70">
        {/* Soft editorial radial halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(197_155_67/0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgb(107_29_29/0.09),transparent_50%)]"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy & CTAs */}
            <Reveal className="space-y-6 text-center lg:col-span-7 lg:text-start">
              {/* Church & program identity pill */}
              <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold/40 bg-surface/85 px-4 py-1.5 text-xs font-semibold text-heading shadow-xs backdrop-blur-xs sm:text-sm">
                <Church className="size-4 text-gold" />
                <span>
                  {SITE.church} — {SITE.location}
                </span>
                <span className="text-gold/60" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1 text-gold-dark dark:text-gold">
                  <GraduationCap className="size-3.5" />
                  مشروع تخرج {SITE.program}
                </span>
              </div>

              {/* Liturgical Invocation */}
              <p className="font-display text-base text-gold-dark sm:text-lg dark:text-gold-light">
                {RESEARCH_INTRODUCTION.invocation}
              </p>

              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-4xl leading-[1.3] font-bold tracking-tight sm:text-5xl lg:text-[3.5rem]">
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
                <Link
                  href="/course"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground shadow-md ring-1 ring-gold/45 transition-all hover:-translate-y-0.5 hover:bg-burgundy-light hover:shadow-lg sm:text-base"
                >
                  <PlayCircle className="size-5 text-gold-light transition-transform group-hover:scale-110" />
                  <span>ابدأ الكورس المرئي</span>
                </Link>

                <Link
                  href="/timeline"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-surface/90 px-7 py-3.5 text-sm font-bold text-heading shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold hover:bg-gold/10 sm:text-base"
                >
                  <Milestone className="size-5 text-gold transition-transform group-hover:scale-110" />
                  <span>استكشف الخط الزمني</span>
                </Link>
              </div>

              {/* Subtle researchers credit */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2 text-xs text-muted sm:text-sm lg:justify-start">
                <span>
                  إعداد الباحثَين:{" "}
                  <strong className="font-semibold text-foreground">
                    {SITE.researchers.join(" و ")}
                  </strong>
                </span>
                <span className="hidden text-gold/50 sm:inline" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/research"
                  className="inline-flex items-center gap-1 font-semibold text-gold-dark transition-colors hover:text-heading dark:text-gold"
                >
                  <span>تصفح البحث المكتوب</span>
                  <ArrowLeft className="size-3.5" />
                </Link>
              </div>
            </Reveal>

            {/* Ornate Antique-Gold Framed Icon Card */}
            <Reveal delay={0.12} className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <div className="relative">
                {/* Ambient golden aura */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-burgundy/20 via-gold/20 to-burgundy/10 opacity-75 blur-2xl dark:opacity-50"
                />

                {/* Outer antique-gold double frame */}
                <div className="relative rounded-[1.75rem] border border-gold/55 bg-surface/95 p-3 shadow-[0_24px_60px_-24px_rgb(26_31_46/0.4)] ring-1 ring-gold/25 sm:p-4 dark:bg-night-elevated/95 dark:shadow-black/60">
                  {/* Corner gold accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 right-2 size-4 rounded-tr-lg border-t-2 border-r-2 border-gold/75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2 left-2 size-4 rounded-tl-lg border-t-2 border-l-2 border-gold/75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 bottom-2 size-4 rounded-br-lg border-r-2 border-b-2 border-gold/75"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 left-2 size-4 rounded-bl-lg border-b-2 border-l-2 border-gold/75"
                  />

                  <div className="relative overflow-hidden rounded-2xl border border-gold/35 bg-ink">
                    <div className="relative aspect-[4/5] w-full">
                      <Image
                        src="/images/hero-icon.jpg"
                        alt="أيقونة قبطية تُصوّر الظهورات الإلهية في العهد القديم"
                        fill
                        priority
                        sizes="(max-width: 768px) 92vw, (max-width: 1024px) 448px, 40vw"
                        className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-parchment">
                        <div>
                          <p className="font-display text-base font-bold text-gold-light sm:text-lg">
                            «هٰذَا هُوَ اللّٰهُ الَّذِي تَجَلَّى لِلآبَاءِ»
                          </p>
                          <p className="mt-0.5 text-[11px] text-parchment/75" dir="ltr">
                            {SITE.titleEn}
                          </p>
                        </div>
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-burgundy/85 text-gold ring-1 ring-gold/50">
                          <CopticCross className="size-5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────── PROJECT STATS STRIP ─────────────────────── */}
      <section aria-label="إحصائيات المشروع" className="relative -mt-px border-b border-border/70 bg-surface/65 backdrop-blur-xs">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {PROJECT_STATS.map(({ value, label, sublabel, href, icon: Icon }, i) => (
              <Reveal key={label} delay={i * 0.05}>
                <Link
                  href={href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface/90 p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-gold/70 hover:shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-3xl font-bold text-heading sm:text-4xl">
                      {toArabicDigits(value)}
                    </span>
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-heading ring-1 ring-gold/30 transition-colors group-hover:bg-primary group-hover:text-gold dark:bg-gold/10 dark:text-gold">
                      <Icon className="size-5" />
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
          <p className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-gold-dark dark:text-gold">
            <Sparkles className="size-4" />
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
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-burgundy/30 bg-gradient-to-br from-burgundy via-burgundy-dark to-ink p-7 text-parchment shadow-lg ring-1 ring-gold/30 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-gold/10 blur-3xl"
              />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-light">
                    <EyeOff className="size-3.5" />
                    الحقيقة الإلهية المطلقة
                  </span>
                  <span className="text-xs text-parchment/60">جوهر اللاهوت غير المنظور</span>
                </div>

                <blockquote className="border-s-2 border-gold/70 ps-4 font-display text-2xl leading-relaxed text-gold-light sm:text-3xl">
                  «اَللهُ لَمْ يَرَهُ أَحَدٌ قَطُّ»
                </blockquote>

                <p className="text-sm leading-loose text-parchment/85 sm:text-base">
                  يعلن الكتاب المقدس بحسم قاطع أن الله «ساكنٌ في نورٍ لا يُدنى منه، الذي لم يره أحد
                  من الناس ولا يقدر أن يراه» (١ تيموثاوس ٦: ١٦)، بل وأكد لكليمه موسى قائلاً: «لا
                  تقدر أن ترى وجهي، لأن الإنسان لا يراني ويعيش» (خروج ٣٣: ٢٠).
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-gold/20 pt-4 text-xs text-gold-light/90">
                <span className="rounded-lg bg-white/8 px-2.5 py-1">يوحنا ١: ١٨</span>
                <span className="rounded-lg bg-white/8 px-2.5 py-1">١ تيموثاوس ٦: ١٦</span>
                <span className="rounded-lg bg-white/8 px-2.5 py-1">خروج ٣٣: ٢٠</span>
              </div>
            </div>
          </Reveal>

          {/* Side B: Old Testament Theophanies */}
          <Reveal delay={0.12}>
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-gold/45 bg-surface p-7 shadow-md ring-1 ring-gold/15 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -left-12 size-44 rounded-full bg-gold/12 blur-3xl"
              />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                    <Eye className="size-3.5" />
                    الظهورات العيانية في العهد القديم
                  </span>
                  <span className="text-xs text-muted">شهادات الآباء والأنبياء</span>
                </div>

                <blockquote className="border-s-2 border-gold ps-4 font-display text-2xl leading-relaxed text-heading sm:text-3xl">
                  «وَجْهاً لِوَجْهٍ» و«فَماً إِلَى فَمٍ»
                </blockquote>

                <p className="text-sm leading-loose text-muted sm:text-base">
                  في المقابل، يزخر العهد القديم بشهادات عيانية صريحة تؤكد أن الله تراءى للآباء
                  والأنبياء وتكلم معهم مباشرةً: إبراهيم عند بلوطات ممرا، يعقوب في فنيئيل، موسى في
                  العليقة وسيناء، يشوع، جدعون، منوح، إشعياء، حزقيال، ودانيال!
                </p>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2 border-t border-border pt-4 text-xs font-semibold text-gold-dark dark:text-gold">
                <span className="rounded-lg bg-gold/10 px-2.5 py-1">تكوين ١٨ و ٣٢</span>
                <span className="rounded-lg bg-gold/10 px-2.5 py-1">خروج ٣ و ٣٣</span>
                <span className="rounded-lg bg-gold/10 px-2.5 py-1">إشعياء ٦</span>
                <span className="rounded-lg bg-gold/10 px-2.5 py-1">حزقيال ١</span>
                <span className="rounded-lg bg-gold/10 px-2.5 py-1">دانيال ٧</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bridging Question */}
        <Reveal delay={0.16} className="my-10 text-center">
          <div className="mx-auto inline-flex max-w-2xl items-center gap-3 rounded-2xl border border-gold/40 bg-parchment-deep/80 px-6 py-4 shadow-xs dark:bg-night-elevated">
            <KeyRound className="size-5 shrink-0 text-gold" />
            <p className="font-display text-lg font-bold text-heading sm:text-xl">
              فكيف نوفّق بين هذه الحقيقة الإلهية المطلقة وتلك الظهورات العيانية الواقعية؟
            </p>
          </div>
        </Reveal>

        {/* The 3 Orthodox Theological Keys */}
        <div className="grid gap-6 md:grid-cols-3">
          {RESEARCH_INTRODUCTION.orthodoxPillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={0.08 * index}>
              <article className="group relative flex h-full flex-col rounded-3xl border border-border bg-surface p-6 shadow-xs transition-all hover:-translate-y-1 hover:border-gold/70 hover:shadow-md sm:p-7">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-2xl bg-primary font-display text-xl font-bold text-gold-light shadow-xs ring-1 ring-gold/40">
                    {toArabicDigits(index + 1)}
                  </span>
                  <span className="text-xs font-semibold text-gold-dark dark:text-gold">
                    المفتاح الأرثوذكسي
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold leading-snug text-heading">
                  {pillar.title.replace(/^[١٢٣123]\.\s*/, "")}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.95] text-muted sm:text-[15px]">
                  {pillar.body}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-5 h-0.5 w-12 rounded-full bg-gold/45 transition-all duration-300 group-hover:w-20 group-hover:bg-gold"
                />
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ────────────────── 6-UNIT INTERACTIVE COURSE OVERVIEW ────────────────── */}
      <section className="border-t border-border/70 bg-parchment-deep/45 py-16 sm:py-24 dark:bg-night-elevated/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-sm font-bold text-gold-dark dark:text-gold">
                <PlayCircle className="size-4" />
                <span>خريطة الكورس المرئي</span>
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">الوحدات الست للدراسة المرئية</h2>
              <p className="text-base leading-relaxed text-muted">
                مسار تعليمي متدرج يغطي ٢٧ حلقة مرئية موثّقة من بدء الخليقة وحتى التجسد الإلهي. اختر
                أي وحدة للانتقال مباشرةً إلى حلقاتها.
              </p>
            </div>
            <Link
              href="/course"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-gold/50 bg-surface px-5 py-2.5 text-sm font-bold text-heading shadow-xs transition-all hover:border-gold hover:bg-gold/10"
            >
              <span>عرض جميع الحلقات ({toArabicDigits(27)})</span>
              <ArrowLeft className="size-4 text-gold" />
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
                    {/* Subtle corner flourish */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 h-20 w-20 bg-gradient-to-br from-gold/12 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                          {unit.label}
                        </span>
                        <span className="text-xs font-semibold text-muted">
                          {toArabicDigits(unit.episodeIds.length)} حلقات
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold leading-snug text-heading transition-colors group-hover:text-burgundy dark:group-hover:text-gold-light">
                        {unit.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{unit.description}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border/80 pt-4 text-xs font-bold">
                      <span className="text-muted">
                        الحلقات {toArabicDigits(firstEp)} – {toArabicDigits(lastEp)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-heading transition-transform group-hover:-translate-x-1 dark:text-gold">
                        <span>تصفح الوحدة</span>
                        <ArrowLeft className="size-4 text-gold" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ────────────────── EXPLORE MORE: LAB & RESEARCH ────────────────── */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Link
              href="/comparisons"
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-gold/70 hover:shadow-md sm:p-8"
            >
              <div className="space-y-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-gold shadow-xs ring-1 ring-gold/40">
                  <Columns2 className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-heading">
                  المعمل اللاهوتي والمقارنات العقائدية
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  ٥ مقارنات لاهوتية دقيقة (من بينها الظهور ضد التجسد، سيناء ضد حوريب، وملاك الرب ضد
                  الملاك المخلوق)، إلى جانب إيضاحات عقائدية أرثوذكسية موثّقة حول رئيس الملائكة
                  ميخائيل وملكي صادق.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:text-heading dark:text-gold">
                <span>انتقل إلى المقارنات والإيضاحات</span>
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/research"
              className="group flex h-full flex-col justify-between rounded-3xl border border-border bg-surface p-7 shadow-xs transition-all hover:-translate-y-1 hover:border-gold/70 hover:shadow-md sm:p-8"
            >
              <div className="space-y-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-gold shadow-xs ring-1 ring-gold/40">
                  <BookOpen className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-bold text-heading">
                  قارئ البحث الكامل والبحث الفوري
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  اقرأ الفصول الأربعة والعشرين للبحث المكتوب كاملةً مع فهرس تفاعلي، ومحرك بحث عربي
                  فوري متجاوز للتشكيل عبر النصوص والآيات وأقوال الآباء، وقائمة المراجع السبعة
                  الموثقة.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-dark group-hover:text-heading dark:text-gold">
                <span>افتح قارئ البحث</span>
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
