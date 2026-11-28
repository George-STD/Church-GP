"use client";

import { useState } from "react";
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
        "w-full overflow-hidden rounded-lg border border-border bg-ink",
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
                "absolute inset-0 size-full border-0 transition-opacity duration-300",
                isLoaded ? "opacity-100" : "opacity-0",
              )}
            />
          </>
        ) : (
          <PendingPlaceholder section={section} />
        )}
      </div>

      {showCaption && (
        <figcaption className="flex items-center justify-between gap-3 border-t border-white/10 bg-ink px-4 py-2.5 text-sm text-parchment/80">
          <div className="flex min-w-0 items-center gap-2">
            <Film className="size-4 shrink-0 text-gold" aria-hidden="true" />
            <span className="truncate">{title}</span>
          </div>
          {embedUrl && (
            <span dir="ltr" className="shrink-0 text-xs text-parchment/50">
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
    <div
      className="absolute inset-0 flex items-center justify-center bg-ink"
      aria-hidden="true"
    >
      <span className="text-xs text-parchment/50">جارٍ التحميل…</span>
    </div>
  );
}

function PendingPlaceholder({ section }: { section?: string }) {
  return (
    <div
      role="status"
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink p-6 text-center"
    >
      <CopticCross className="size-8 text-gold/50" />
      <p className="font-display text-lg text-parchment/85">لم يُرفع الفيديو بعد</p>
      {section && <p className="text-xs text-parchment/50">{section}</p>}
    </div>
  );
}
