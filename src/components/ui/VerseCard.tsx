import type { ReactNode } from "react";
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
 * Printed-quotation style Bible verse block in Amiri typography with gold side border.
 */
export function VerseCard({ reference, renderedText, compact = false, className }: VerseCardProps) {
  const citation = formatBibleRef(reference);
  const body = renderedText ?? reference.text;

  if (!body) {
    return <span className={cn("verse-ref", className)}>{citation}</span>;
  }

  return (
    <blockquote className={cn("border-s-2 border-gold ps-4", compact ? "py-0.5" : "py-1", className)}>
      <p
        className={cn(
          "font-display text-foreground",
          compact ? "text-base leading-relaxed sm:text-lg" : "verse",
        )}
      >
        «{body}»
      </p>
      <cite className="mt-1.5 block text-sm not-italic text-muted">— {citation}</cite>
    </blockquote>
  );
}
