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
  "trinitarian-counsel": "text-muted",
  "angel-of-the-lord": "text-muted",
  man: "text-muted",
  fire: "text-muted",
  cloud: "text-muted",
  glory: "text-muted",
  vision: "text-muted",
  dream: "text-muted",
  voice: "text-muted",
  incarnation: "text-burgundy dark:text-gold-light",
};
