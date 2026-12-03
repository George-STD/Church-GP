import Link from "next/link";
import { Church, GraduationCap, PenLine, Presentation } from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { NAV_LINKS, SITE } from "@/lib/site";
import { toArabicDigits } from "@/lib/utils";

export function Footer() {
  const year = toArabicDigits(new Date().getFullYear());

  return (
    <footer className="relative mt-24 overflow-hidden bg-lapis-dark text-parchment/85 dark:bg-night-elevated">
      {/* Illuminated Lapis · Gold · Crimson ribbon */}
      <div className="h-1 bg-gradient-to-l from-crimson via-gold to-lapis-light" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgb(198_146_54/0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgb(139_35_50/0.12),transparent_50%)]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Project */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-crimson text-gold-light shadow-md ring-1 ring-gold/50">
              <CopticCross className="size-6" />
            </span>
            <div>
              <p className="font-display text-xl font-bold text-gold-light">{SITE.title}</p>
              <p className="text-xs tracking-wide text-parchment/60" dir="ltr">
                {SITE.titleEn}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-parchment/75">{SITE.description}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="روابط سريعة">
          <h2 className="mb-4 font-sans text-sm font-bold text-gold-light">روابط سريعة</h2>
          <ul className="grid grid-cols-2 gap-2.5 text-sm">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-gold/20 pt-3.5">
            <Link
              href="/present"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-parchment/80 transition-colors hover:border-gold/60 hover:bg-gold/15 hover:text-gold-light"
            >
              <Presentation className="size-3.5 text-gold-light" aria-hidden="true" />
              <span>وضع العرض التقديمي</span>
            </Link>
          </div>
        </nav>

        {/* Credits */}
        <div className="space-y-4 text-sm">
          <h2 className="font-sans text-sm font-bold text-gold-light">عن المشروع</h2>
          <p className="flex items-start gap-2.5">
            <Church className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              {SITE.church}
              <br />
              <span className="text-parchment/65">{SITE.location}</span>
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <GraduationCap className="size-4 shrink-0 text-gold" aria-hidden="true" />
            مشروع تخرج — {SITE.program}
          </p>
          <p className="flex items-start gap-2.5">
            <PenLine className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              إعداد:{" "}
              {SITE.researchers.map((name, i) => (
                <span key={name}>
                  <span className="font-semibold text-gold-light">{name}</span>
                  {i < SITE.researchers.length - 1 && " و "}
                </span>
              ))}
            </span>
          </p>
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <OrnamentDivider className="text-gold/55" />
        <p className="mt-6 text-center text-xs text-parchment/60">
          «اَللهُ لَمْ يَرَهُ أَحَدٌ قَطُّ. اَلابْنُ الْوَحِيدُ الَّذِي هُوَ فِي حِضْنِ الآبِ هُوَ خَبَّرَ» (يو ١: ١٨)
          <span className="mx-2 text-gold/60">•</span>
          {year}
        </p>
      </div>
    </footer>
  );
}
