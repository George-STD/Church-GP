"use client";

import { VideoPlayer } from "@/components/video/VideoPlayer";
import type { VideoAspectRatio } from "@/lib/video";

interface DriveVideoPlayerProps {
  /** Google Drive file ID (or share URL). Empty → elegant placeholder. */
  id?: string | null;
  /** Accessible iframe title + optional caption. */
  title: string;
  /** Optional aspect ratio (defaults to "9:16"). */
  aspectRatio?: VideoAspectRatio;
  /** Show the caption bar under the frame. */
  showCaption?: boolean;
  className?: string;
}

/**
 * Backward-compatible wrapper around the unified `VideoPlayer` component.
 */
export function DriveVideoPlayer({
  id,
  title,
  aspectRatio = "9:16",
  showCaption = false,
  className,
}: DriveVideoPlayerProps) {
  return (
    <VideoPlayer
      sourceType="gdrive"
      sourceId={id}
      title={title}
      aspectRatio={aspectRatio}
      showCaption={showCaption}
      className={className}
    />
  );
}
