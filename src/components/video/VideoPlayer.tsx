"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Film } from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import {
  getVideoEmbedUrl,
  type VideoAspectRatio,
  type VideoSourceType,
} from "@/lib/video";
import { cn } from "@/lib/utils";

export interface VideoPlayerProps {
  /** Hosting platform: Google Drive ("gdrive") or YouTube / Shorts ("youtube"). */
  sourceType?: VideoSourceType;
  /** Raw video ID or full share URL. Empty → clean fallback placeholder UI. */
  sourceId?: string | null;
  /** Accessible iframe title and optional caption text. */
  title: string;
  /** Optional unit/section label shown in caption or fallback card. */
  section?: string;
  /** Video aspect ratio — defaults to vertical "9:16". */
  aspectRatio?: VideoAspectRatio;
  /** Render the editorial caption footer below the frame. */
  showCaption?: boolean;
  className?: string;
}

const ASPECT_CLASSES: Record<VideoAspectRatio, string> = {
  "9:16": "aspect-[9/16]",
  "16:9": "aspect-video",
  "4:3": "aspect-[4/3]",
  "1:1": "aspect-square",
};

const FRAME_MAX_WIDTH: Record<VideoAspectRatio, string> = {
  "9:16": "mx-auto max-w-[400px]",
  "16:9": "w-full",
  "4:3": "mx-auto max-w-3xl",
  "1:1": "mx-auto max-w-[540px]",
};

const SOURCE_LABELS: Record<VideoSourceType, string> = {
  gdrive: "Google Drive",
  youtube: "YouTube",
};

export function VideoPlayer({
  sourceType = "gdrive",
  sourceId,
  title,
  section,
  aspectRatio = "9:16",
  showCaption = false,
  className,
}: VideoPlayerProps) {
  const embedUrl = getVideoEmbedUrl(sourceType, sourceId);
  // Tracks which URL finished loading, so the skeleton resets whenever the video changes.
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const isLoaded = Boolean(embedUrl) && loadedUrl === embedUrl;

  return (
    <figure
      className={cn(
        "w-full overflow-hidden rounded-3xl border border-gold/40 bg-lapis-dark shadow-[0_24px_60px_-20px_rgb(15_35_66/0.55)]",
        "ring-1 ring-gold/25 dark:shadow-black/60",
        FRAME_MAX_WIDTH[aspectRatio],
        className,
      )}
    >
      <div className={cn("relative w-full bg-night", ASPECT_CLASSES[aspectRatio])}>
        {embedUrl ? (
          <>
            {!isLoaded && <LoadingSkeleton />}
            <iframe
              key={embedUrl}
              src={embedUrl}
              title={title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setLoadedUrl(embedUrl)}
              className={cn(
                "absolute inset-0 size-full border-0 transition-opacity duration-500",
                isLoaded ? "opacity-100" : "opacity-0",
              )}
            />
          </>
        ) : (
          <PendingPlaceholder section={section} aspectRatio={aspectRatio} />
        )}
      </div>

      {showCaption && (
        <figcaption className="flex items-center justify-between gap-3 border-t border-gold/25 bg-lapis-dark px-4 py-3 text-sm text-parchment/85 dark:bg-night-elevated">
          <div className="flex min-w-0 items-center gap-2">
            <Film className="size-4 shrink-0 text-gold-light" aria-hidden="true" />
            <span className="truncate font-medium">{title}</span>
          </div>
          {embedUrl && (
            <span
              dir="ltr"
              className="shrink-0 rounded-full border border-gold/35 bg-gold/12 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light"
            >
              {SOURCE_LABELS[sourceType]}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}

function LoadingSkeleton() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-lapis-dark" aria-hidden="true">
      <div className="absolute inset-0 animate-shimmer bg-gradient-to-l from-transparent via-gold/12 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <CopticCross className="size-12 animate-pulse text-gold/45" />
      </div>
    </div>
  );
}

function PendingPlaceholder({
  section,
  aspectRatio,
}: {
  section?: string;
  aspectRatio: VideoAspectRatio;
}) {
  return (
    <div
      role="status"
      className="absolute inset-0 flex flex-col items-center justify-center gap-4 overflow-hidden bg-[radial-gradient(ellipse_at_center,_#1f3a68_0%,_#112240_55%,_#0b111d_100%)] p-6 text-center"
    >
      {/* Decorative illuminated antique-gold inner frame */}
      <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/25 sm:inset-5" />
      <div className="pointer-events-none absolute inset-0 animate-shimmer bg-gradient-to-l from-transparent via-gold/[0.07] to-transparent" />

      <motion.div
        animate={{ scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-crimson/85 text-gold-light shadow-lg ring-1 ring-gold/50 sm:size-20"
      >
        <span className="absolute inset-0 rounded-full bg-gold/15 blur-xl" />
        <CopticCross className="relative size-9 sm:size-11" />
      </motion.div>

      <div className="relative space-y-2">
        {section && <p className="text-xs font-semibold text-gold-light/85">{section}</p>}
        <p className="font-display text-xl font-bold text-gold-light sm:text-2xl">
          جاري تجهيز الفيديو...
        </p>
        <p className="text-xs text-parchment/70 sm:text-sm">
          سيتم رفع هذه الحلقة قريباً بنعمة الله
        </p>
      </div>

      <span
        dir="ltr"
        className="relative rounded-full border border-gold/30 bg-white/5 px-3 py-0.5 text-[11px] font-medium text-parchment/60"
      >
        {aspectRatio} • Google Drive / YouTube Ready
      </span>

      <div className="relative flex gap-1.5" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-1.5 rounded-full bg-gold-light"
            animate={{ opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    </div>
  );
}
