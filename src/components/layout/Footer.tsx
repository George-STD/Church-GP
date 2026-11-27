import Link from "next/link";
import { Church, GraduationCap, PenLine, Presentation } from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { NAV_LINKS, SITE } from "@/lib/site";
import { toArabicDigits } from "@/lib/utils";

export function Footer() {
  const year = toArabicDigits(new Date().getFullYear());

  return (
    <footer className="mt-24 bg-ink text-parchment/85 dark:bg-night-elevated">
      <div className="h-1 bg-gradient-to-l from-burgundy via-gold to-burgundy" />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Project */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-burgundy text-gold ring-1 ring-gold/40">
              <CopticCross className="size-6" />
            </span>
            <div>
              <p className="font-display text-xl font-bold text-gold-light">{SITE.title}</p>
              <p className="text-xs tracking-wide text-parchment/60" dir="ltr">
                {SITE.titleEn}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-parchment/70">{SITE.description}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="روابط سريعة">
          <h2 className="mb-4 font-sans text-sm font-bold text-gold">روابط سريعة</h2>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className="transition-colors hover:text-gold-light">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-gold/15 pt-3">
            <Link
              href="/present"
              className="inline-flex items-center gap-2 text-xs font-medium text-parchment/65 transition-colors hover:text-gold-light"
            >
              <Presentation className="size-3.5 text-gold/80" aria-hidden="true" />
              <span>وضع العرض التقديمي</span>
            </Link>
          </div>
        </nav>

        {/* Credits */}
        <div className="space-y-4 text-sm">
          <h2 className="font-sans text-sm font-bold text-gold">عن المشروع</h2>
          <p className="flex items-start gap-2.5">
            <Church className="mt-0.5 size-4 shrink-0 text-gold" />
            <span>
              {SITE.church}
              <br />
              <span className="text-parchment/60">{SITE.location}</span>
            </span>
          </p>
          <p className="flex items-center gap-2.5">
            <GraduationCap className="size-4 shrink-0 text-gold" />
            مشروع تخرج — {SITE.program}
          </p>
          <p className="flex items-start gap-2.5">
            <PenLine className="mt-0.5 size-4 shrink-0 text-gold" />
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

      <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <OrnamentDivider className="text-gold/50" />
        <p className="mt-6 text-center text-xs text-parchment/50">
          «اَللهُ لَمْ يَرَهُ أَحَدٌ قَطُّ. اَلابْنُ الْوَحِيدُ الَّذِي هُوَ فِي حِضْنِ الآبِ هُوَ خَبَّرَ» (يو ١: ١٨)
          <span className="mx-2">•</span>
          {year}
        </p>
      </div>
    </footer>
  );
}
