import type { ReactNode } from "react";
import { BookOpen } from "lucide-react";
import type { BibleReference } from "@/types/theophany";
import { formatBibleRef } from "@/lib/format";
import { cn } from "@/lib/utils";

interface VerseCardProps {
  reference: BibleReference;
  /** Optional custom rendered verse body (e.g. with search highlights). */
  renderedText?: ReactNode;
  compact?: boolean;
  className?: string;
}

/**
 * Illuminated-manuscript Bible verse quotation card in Amiri typography with antique-gold accent bar.
 */
export function VerseCard({ reference, renderedText, compact = false, className }: VerseCardProps) {
  const citation = formatBibleRef(reference);
  const body = renderedText ?? reference.text;

  if (!body) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-xl border border-gold/35 bg-gold/[0.08] px-3 py-1.5 shadow-2xs",
          className,
        )}
      >
        <BookOpen className="size-3.5 shrink-0 text-gold-dark dark:text-gold" aria-hidden="true" />
        <span className="verse-ref">{citation}</span>
      </div>
    );
  }

  return (
    <blockquote
      className={cn(
        "relative overflow-hidden rounded-2xl border border-gold/30 border-s-[4px] border-s-gold bg-surface/95 shadow-xs",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-l before:from-gold/[0.08] before:via-transparent before:to-transparent",
        compact ? "px-4 py-3.5" : "px-5 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      <p
        className={cn(
          "relative font-display text-foreground",
          compact ? "text-base leading-relaxed sm:text-lg" : "verse",
        )}
      >
        «{body}»
      </p>
      <footer className="relative mt-2.5 flex items-center gap-2">
        <span className="h-px w-5 bg-gold/65" aria-hidden="true" />
        <BookOpen className="size-3.5 shrink-0 text-gold-dark dark:text-gold" aria-hidden="true" />
        <cite className="verse-ref not-italic">{citation}</cite>
      </footer>
    </blockquote>
  );
}
