"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Film, Sparkles } from "lucide-react";
import { CopticCross } from "@/components/ui/CopticCross";
import {
  getVideoEmbedUrl,
  getVideoExternalUrl,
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
  "9:16": "mx-auto max-w-[460px]",
  "16:9": "w-full",
  "4:3": "mx-auto max-w-3xl",
  "1:1": "mx-auto max-w-[540px]",
};

const SOURCE_LABELS: Record<VideoSourceType, string> = {
  gdrive: "Google Drive",
  youtube: "YouTube",
};

/**
 * Virtual viewport width (px) given to Google Drive's /preview iframe when the
 * rendered container is narrower (especially on mobile portrait screens).
 * Prevents Google Drive's embedded player from collapsing into oversized,
 * two-row controls stacked over the center of vertical 9:16 videos and
 * clipping the fullscreen button off the right edge.
 */
const GDRIVE_VIRTUAL_WIDTH = 680;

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
  const externalUrl = getVideoExternalUrl(sourceType, sourceId);

  const frameRef = useRef<HTMLDivElement>(null);
  const [frameSize, setFrameSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });

  // Tracks which URL finished loading, so the skeleton resets whenever the video changes.
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const isLoaded = Boolean(embedUrl) && loadedUrl === embedUrl;

  useEffect(() => {
    const el = frameRef.current;
    if (!el || sourceType !== "gdrive") return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const nextW = Math.round(rect.width * 2) / 2;
      const nextH = Math.round(rect.height * 2) / 2;
      setFrameSize((prev) =>
        prev.width === nextW && prev.height === nextH
          ? prev
          : { width: nextW, height: nextH },
      );
    };

    updateSize();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [sourceType]);

  const shouldScaleDrive =
    sourceType === "gdrive" &&
    frameSize.width > 0 &&
    frameSize.height > 0 &&
    frameSize.width < GDRIVE_VIRTUAL_WIDTH;

  const wrapperStyle: CSSProperties | undefined = shouldScaleDrive
    ? {
        width: `${GDRIVE_VIRTUAL_WIDTH}px`,
        height: `${frameSize.height / (frameSize.width / GDRIVE_VIRTUAL_WIDTH)}px`,
        transform: `scale(${frameSize.width / GDRIVE_VIRTUAL_WIDTH})`,
        transformOrigin: "0 0",
      }
    : undefined;

  return (
    <figure
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-gold/40 bg-lapis-dark shadow-[0_24px_60px_-20px_rgb(15_35_66/0.55)] sm:rounded-3xl",
        "ring-1 ring-gold/25 dark:shadow-black/60",
        FRAME_MAX_WIDTH[aspectRatio],
        className,
      )}
    >
      <div
        ref={frameRef}
        dir="ltr"
        className={cn(
          "relative w-full overflow-hidden bg-night [contain:layout_paint]",
          ASPECT_CLASSES[aspectRatio],
        )}
      >
        {embedUrl ? (
          <>
            {!isLoaded && <LoadingSkeleton />}
            {/* Keep wrapper element constant so ResizeObserver updates never remount the iframe.
                Placing the scale transform on the wrapper also allows the iframe itself to enter
                native unscaled fullscreen cleanly via the browser Top Layer. */}
            <div
              style={wrapperStyle}
              className={shouldScaleDrive ? "absolute top-0 left-0" : "absolute inset-0"}
            >
              <iframe
                key={embedUrl}
                src={embedUrl}
                title={title}
                loading="eager"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setLoadedUrl(embedUrl)}
                className={cn(
                  "size-full border-0 transition-opacity duration-500",
                  isLoaded ? "opacity-100" : "opacity-0",
                )}
              />
            </div>
          </>
        ) : (
          <PendingPlaceholder section={section} aspectRatio={aspectRatio} />
        )}
      </div>

      {showCaption && (
        <figcaption className="border-t border-gold/25 bg-lapis-dark px-4 py-3 text-sm text-parchment/85 dark:bg-night-elevated">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <Film className="size-4 shrink-0 text-gold-light" aria-hidden="true" />
              <span className="truncate font-medium">{title}</span>
            </div>
            {embedUrl && (
              <div className="flex shrink-0 items-center gap-2">
                <span
                  dir="ltr"
                  className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-gold/12 px-2.5 py-0.5 text-[11px] font-semibold text-gold-light"
                >
                  <Sparkles className="size-3" aria-hidden="true" />
                  <span>HD • {SOURCE_LABELS[sourceType]}</span>
                </span>
                {externalUrl && (
                  <a
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-gold/35 bg-white/8 px-2.5 py-0.5 text-[11px] font-bold text-parchment transition hover:border-gold hover:bg-gold/20 hover:text-gold-light"
                  >
                    <span>الجودة الأصلية</span>
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
          {embedUrl && sourceType === "gdrive" && (
            <p className="mt-2 border-t border-white/10 pt-2 text-[11px] leading-relaxed text-parchment/65">
              لأعلى دقة (1080p) اضغط ⚙ داخل المشغّل · لإخفاء أزرار التحكم أثناء المشاهدة على الموبايل اضغط لمسة واحدة أعلى الفيديو أو افتح ملء الشاشة.
            </p>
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
      dir="rtl"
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
