"use client";

import { CheckCircle2, Circle } from "lucide-react";
import { useWatchedEpisodes } from "@/hooks/useWatchedEpisodes";
import { cn, toArabicDigits } from "@/lib/utils";
import type { EpisodeId } from "@/types/theophany";

interface EpisodeWatchToggleProps {
  episodeId: EpisodeId;
  className?: string;
}

export function EpisodeWatchToggle({ episodeId, className }: EpisodeWatchToggleProps) {
  const { isWatched, toggleWatched, count, total } = useWatchedEpisodes();
  const watched = isWatched(episodeId);

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => toggleWatched(episodeId)}
        aria-pressed={watched}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors",
          watched
            ? "border-emerald-600/45 bg-emerald-600 text-white hover:bg-emerald-700 dark:border-emerald-500/40"
            : "border-foreground/20 bg-surface text-heading hover:border-foreground/40 hover:bg-foreground/[0.03]",
        )}
      >
        {watched ? (
          <CheckCircle2 className="size-4 shrink-0" />
        ) : (
          <Circle className="size-4 shrink-0 text-gold-dark dark:text-gold" />
        )}
        <span>{watched ? "تمت المشاهدة" : "تحديد كـ تمت المشاهدة"}</span>
      </button>

      <span className="text-xs font-semibold text-muted">
        إنجازك الكلي: {toArabicDigits(count)} / {toArabicDigits(total)} حلقة
      </span>
    </div>
  );
}
