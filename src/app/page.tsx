import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { UNITS } from "@/data/episodes";
import { RESEARCH_INTRODUCTION } from "@/data/research";
import { SITE } from "@/lib/site";
import { toArabicDigits } from "@/lib/utils";

const PROJECT_STATS = [
  { value: 27, label: "حلقة مرئية", href: "/course" },
  { value: 24, label: "فصل بحثي", href: "/research" },
  { value: 31, label: "محطة زمنية", href: "/timeline" },
  { value: 7, label: "مراجع موثقة", href: "/research#references" },
] as const;

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* ───────────────────────── HERO SECTION ───────────────────────── */}
      <section>
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy & CTAs */}
            <Reveal className="space-y-6 text-start lg:col-span-7">
              <p className="text-sm text-muted">
                {SITE.church} — {SITE.location} · مشروع تخرج {SITE.program}
              </p>

              {/* Liturgical Invocation */}
              <p className="font-display text-base text-gold-dark sm:text-lg dark:text-gold-light">
                {RESEARCH_INTRODUCTION.invocation}
              </p>

              {/* Main Title */}
              <div className="space-y-4">
                <h1 className="text-4xl leading-[1.3] font-bold tracking-tight sm:text-5xl lg:text-[3.5rem]">
                  {SITE.title}
                </h1>
                <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                  {RESEARCH_INTRODUCTION.subtitle}. رحلة كتابية وآبائية متكاملة تتتبع إعلانات
                  أقنوم الابن الكلمة للآباء والأنبياء من فجر الخليقة وحتى ملء الزمان وسر التجسد
                  الإلهي.
                </p>
              </div>

              {/* Primary CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/course" className="btn-primary px-6 py-3 sm:text-base">
                  ابدأ الكورس المرئي
                </Link>
                <Link href="/timeline" className="btn-secondary px-6 py-3 sm:text-base">
                  الخط الزمني
                </Link>
              </div>

              {/* Researchers credit */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-xs text-muted sm:text-sm">
                <span>
                  إعداد الباحثَين:{" "}
                  <strong className="font-semibold text-foreground">
                    {SITE.researchers.join(" و ")}
                  </strong>
                </span>
                <span className="hidden text-border sm:inline" aria-hidden="true">
                  |
                </span>
                <Link href="/research" className="text-link">
                  تصفح البحث المكتوب
                </Link>
              </div>
            </Reveal>

            {/* Coptic Icon Figure */}
            <Reveal delay={0.12} className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
              <figure>
                <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-border bg-ink">
                  <Image
                    src="/images/hero-icon.jpg"
                    alt="أيقونة قبطية تُصوّر الظهورات الإلهية في العهد القديم"
                    fill
                    priority
                    sizes="(max-width: 768px) 92vw, (max-width: 1024px) 448px, 40vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-2 text-xs text-muted">
                  أيقونة قبطية — الظهورات الإلهية في العهد القديم
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─────────────────────── PROJECT STATS STRIP ─────────────────────── */}
      <section aria-label="إحصائيات المشروع" className="border-y border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {PROJECT_STATS.map(({ value, label, href }, i) => (
              <Reveal
                key={label}
                delay={i * 0.05}
                className="border-s border-border [&:nth-child(odd)]:border-s-0 [&:nth-child(n+3)]:border-t lg:[&:nth-child(odd)]:border-s lg:[&:nth-child(n+3)]:border-t-0 lg:first:border-s-0"
              >
                <Link
                  href={href}
                  className="block px-4 py-6 transition-colors hover:bg-foreground/[0.02]"
                >
                  <span className="font-display text-4xl font-bold text-heading">
                    {toArabicDigits(value)}
                  </span>
                  <p className="mt-1 text-sm text-muted">{label}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── الإشكالية اللاهوتية الكبرى + 3 ORTHODOX KEYS ───────────── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <Reveal className="max-w-3xl space-y-3">
          <h2 className="text-3xl font-bold sm:text-4xl">الإشكالية اللاهوتية الكبرى</h2>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            سؤال محوري يبدو في ظاهره متناقضاً، غير أن اللاهوت القبطي الأرثوذكسي يكشف من خلاله
            انسجام العهدين ووحدة التدبير الخلاصي.
          </p>
        </Reveal>

        {/* The Two-Sided Contrast */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-2">
          {/* Side A: "الله لم يره أحد قط" */}
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col justify-between rounded-lg bg-burgundy p-7 text-parchment sm:p-9 dark:bg-burgundy-dark">
              <div className="space-y-5">
                <p className="text-sm font-semibold text-gold-light">الحقيقة الإلهية المطلقة</p>

                <blockquote className="border-s-2 border-gold/70 ps-4 font-display text-2xl leading-relaxed text-gold-light sm:text-3xl">
                  «اَللهُ لَمْ يَرَهُ أَحَدٌ قَطُّ»
                </blockquote>

                <p className="text-sm leading-loose text-parchment/85 sm:text-base">
                  يعلن الكتاب المقدس بحسم قاطع أن الله «ساكنٌ في نورٍ لا يُدنى منه، الذي لم يره أحد
                  من الناس ولا يقدر أن يراه» (١ تيموثاوس ٦: ١٦)، بل وأكد لكليمه موسى قائلاً: «لا
                  تقدر أن ترى وجهي، لأن الإنسان لا يراني ويعيش» (خروج ٣٣: ٢٠).
                </p>
              </div>

              <p className="mt-6 border-t border-gold/20 pt-4 text-sm text-parchment/70">
                يوحنا ١: ١٨ · ١ تيموثاوس ٦: ١٦ · خروج ٣٣: ٢٠
              </p>
            </div>
          </Reveal>

          {/* Side B: Old Testament Theophanies */}
          <Reveal delay={0.12}>
            <div className="panel flex h-full flex-col justify-between p-7 sm:p-9">
              <div className="space-y-5">
                <p className="text-sm font-semibold text-gold-dark dark:text-gold">
                  الظهورات العيانية في العهد القديم
                </p>

                <blockquote className="border-s-2 border-gold ps-4 font-display text-2xl leading-relaxed text-heading sm:text-3xl">
                  «وَجْهاً لِوَجْهٍ» و«فَماً إِلَى فَمٍ»
                </blockquote>

                <p className="text-sm leading-loose text-muted sm:text-base">
                  في المقابل، يزخر العهد القديم بشهادات عيانية صريحة تؤكد أن الله تراءى للآباء
                  والأنبياء وتكلم معهم مباشرةً: إبراهيم عند بلوطات ممرا، يعقوب في فنيئيل، موسى في
                  العليقة وسيناء، يشوع، جدعون، منوح، إشعياء، حزقيال، ودانيال!
                </p>
              </div>

              <p className="mt-6 border-t border-border pt-4 text-sm text-muted">
                تكوين ١٨ و ٣٢ · خروج ٣ و ٣٣ · إشعياء ٦ · حزقيال ١ · دانيال ٧
              </p>
            </div>
          </Reveal>
        </div>

        {/* Bridging Question */}
        <Reveal delay={0.16} className="my-12 text-center">
          <p className="mx-auto max-w-2xl font-display text-2xl font-bold text-heading">
            فكيف نوفّق بين هذه الحقيقة الإلهية المطلقة وتلك الظهورات العيانية الواقعية؟
          </p>
        </Reveal>

        {/* The 3 Orthodox Theological Keys */}
        <div className="grid gap-6 md:grid-cols-3">
          {RESEARCH_INTRODUCTION.orthodoxPillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={0.08 * index}>
              <article className="flex h-full flex-col border-t-2 border-gold pt-5">
                <span className="font-display text-4xl font-bold text-gold-dark dark:text-gold">
                  {toArabicDigits(index + 1)}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug text-heading">
                  {pillar.title.replace(/^[١٢٣123]\.\s*/, "")}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-[1.95] text-muted sm:text-[15px]">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ────────────────── 6-UNIT INTERACTIVE COURSE OVERVIEW ────────────────── */}
      <section className="border-t border-border bg-parchment-deep/45 py-16 sm:py-24 dark:bg-night-elevated/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="eyebrow">خريطة الكورس المرئي</p>
              <h2 className="text-3xl font-bold sm:text-4xl">الوحدات الست للدراسة المرئية</h2>
              <p className="text-base leading-relaxed text-muted">
                مسار تعليمي متدرج يغطي ٢٧ حلقة مرئية موثّقة من بدء الخليقة وحتى التجسد الإلهي. اختر
                أي وحدة للانتقال مباشرةً إلى حلقاتها.
              </p>
            </div>
            <Link href="/course" className="text-link shrink-0 text-sm">
              عرض جميع الحلقات ({toArabicDigits(27)})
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
                    className="panel flex h-full flex-col justify-between p-6 transition-colors hover:border-foreground/30"
                  >
                    <div>
                      <p className="text-sm text-muted">
                        {unit.label} · {toArabicDigits(unit.episodeIds.length)} حلقات
                      </p>

                      <h3 className="mt-3 font-display text-xl font-bold leading-snug text-heading">
                        {unit.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-muted">{unit.description}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-sm">
                      <span className="text-muted">
                        الحلقات {toArabicDigits(firstEp)} – {toArabicDigits(lastEp)}
                      </span>
                      <span className="font-semibold text-heading dark:text-gold-light">
                        تصفح الوحدة ←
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
              className="panel flex h-full flex-col justify-between p-7 transition-colors hover:border-foreground/30 sm:p-8"
            >
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-heading">
                  المعمل اللاهوتي والمقارنات العقائدية
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  ٥ مقارنات لاهوتية دقيقة (من بينها الظهور ضد التجسد، سيناء ضد حوريب، وملاك الرب ضد
                  الملاك المخلوق)، إلى جانب إيضاحات عقائدية أرثوذكسية موثّقة حول رئيس الملائكة
                  ميخائيل وملكي صادق.
                </p>
              </div>
              <span className="mt-6 text-sm font-semibold text-heading dark:text-gold-light">
                المقارنات ←
              </span>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              href="/research"
              className="panel flex h-full flex-col justify-between p-7 transition-colors hover:border-foreground/30 sm:p-8"
            >
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-bold text-heading">
                  قارئ البحث الكامل والبحث الفوري
                </h3>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  اقرأ الفصول الأربعة والعشرين للبحث المكتوب كاملةً مع فهرس تفاعلي، ومحرك بحث عربي
                  فوري متجاوز للتشكيل عبر النصوص والآيات وأقوال الآباء، وقائمة المراجع السبعة
                  الموثقة.
                </p>
              </div>
              <span className="mt-6 text-sm font-semibold text-heading dark:text-gold-light">
                قارئ البحث ←
              </span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
