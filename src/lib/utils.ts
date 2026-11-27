/** Tiny className joiner (no extra deps). */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

const arabicDigits = new Intl.NumberFormat("ar-EG", { useGrouping: false });

/** 12 → "١٢" */
export function toArabicDigits(n: number): string {
  return arabicDigits.format(n);
}
