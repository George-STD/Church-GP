import type { BibleReference, Presenter, TheophanyForm } from "@/types/theophany";
import { toArabicDigits } from "@/lib/utils";

/** Formats a BibleReference into Arabic editorial citation, e.g. "خروج ٣: ٢-٦". */
export function formatBibleRef(ref: BibleReference): string {
  const ch = toArabicDigits(ref.chapter);
  if (!ref.verseStart || ref.verseStart <= 0) {
    return `${ref.book} ${ch}`;
  }
  const start = toArabicDigits(ref.verseStart);
  if (ref.verseEnd && ref.verseEnd !== ref.verseStart) {
    return `${ref.book} ${ch}: ${start}-${toArabicDigits(ref.verseEnd)}`;
  }
  return `${ref.book} ${ch}: ${start}`;
}

export const PRESENTER_LABELS: Record<Presenter, string> = {
  george: "جورج أسامة",
  mario: "ماريو روماني",
};

export const THEOPHANY_FORM_LABELS: Record<TheophanyForm, string> = {
  "trinitarian-counsel": "إعلان الثالوث القدوس",
  "angel-of-the-lord": "ملاك الرب (يهوه)",
  man: "هيئة إنسان / رجل",
  fire: "نار / لهيب نار",
  cloud: "سحاب / عمود السحاب",
  glory: "المجد الإلهي",
  vision: "رؤيا نبوية",
  dream: "حلم إلهي",
  voice: "صوت إلهي",
  incarnation: "التجسد الإلهي",
};

export const THEOPHANY_FORM_STYLES: Record<TheophanyForm, string> = {
  "trinitarian-counsel":
    "border-burgundy/30 bg-burgundy/10 text-burgundy dark:border-gold/35 dark:bg-gold/15 dark:text-gold-light",
  "angel-of-the-lord":
    "border-gold/45 bg-gold/15 text-gold-dark dark:border-gold/40 dark:bg-gold/15 dark:text-gold-light",
  man: "border-burgundy/25 bg-burgundy/8 text-heading dark:border-gold/30 dark:bg-burgundy/25 dark:text-gold-light",
  fire: "border-amber-600/35 bg-amber-500/12 text-amber-800 dark:border-amber-400/30 dark:bg-amber-500/15 dark:text-amber-300",
  cloud:
    "border-sky-700/25 bg-sky-600/10 text-sky-900 dark:border-sky-400/30 dark:bg-sky-400/12 dark:text-sky-200",
  glory:
    "border-gold/50 bg-gradient-to-l from-gold/20 to-gold/5 text-gold-dark dark:border-gold/45 dark:text-gold-light",
  vision:
    "border-indigo-700/25 bg-indigo-600/10 text-indigo-900 dark:border-indigo-400/30 dark:bg-indigo-400/12 dark:text-indigo-200",
  dream:
    "border-purple-700/25 bg-purple-600/10 text-purple-900 dark:border-purple-400/30 dark:bg-purple-400/12 dark:text-purple-200",
  voice:
    "border-teal-700/25 bg-teal-600/10 text-teal-900 dark:border-teal-400/30 dark:bg-teal-400/12 dark:text-teal-200",
  incarnation:
    "border-gold bg-primary text-gold-light dark:border-gold/70 dark:bg-burgundy dark:text-gold-light",
};
