"use client";

import { motion } from "framer-motion";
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
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => toggleWatched(episodeId)}
        aria-pressed={watched}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-bold shadow-xs transition-all",
          watched
            ? "border-emerald-600/45 bg-emerald-600 text-white shadow-sm hover:bg-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-600/90"
            : "border-gold/55 bg-surface text-heading hover:border-gold hover:bg-gold/10",
        )}
      >
        {watched ? (
          <CheckCircle2 className="size-4.5 shrink-0" aria-hidden="true" />
        ) : (
          <Circle className="size-4.5 shrink-0 text-gold" aria-hidden="true" />
        )}
        <span>{watched ? "تمت المشاهدة" : "تحديد كـ تمت المشاهدة"}</span>
      </motion.button>

      <span className="text-xs font-semibold text-muted">
        إنجازك الكلي: {toArabicDigits(count)} / {toArabicDigits(total)} حلقة
      </span>
    </div>
  );
}
