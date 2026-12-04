export type VideoSourceType = "gdrive" | "youtube";

export type VideoAspectRatio = "9:16" | "16:9" | "4:3" | "1:1";

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]{10,}$/;
const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

/**
 * Accepts a raw Google Drive file ID or full share URL and returns a clean ID,
 * or "" when empty / unrecognizable.
 */
export function normalizeDriveFileId(input?: string | null): string {
  const value = input?.trim() ?? "";
  if (!value) return "";

  const fromPath = value.match(/\/d\/([A-Za-z0-9_-]+)/);
  if (fromPath?.[1]) return fromPath[1];

  const fromQuery = value.match(/[?&]id=([A-Za-z0-9_-]+)/);
  if (fromQuery?.[1]) return fromQuery[1];

  return DRIVE_ID_PATTERN.test(value) ? value : "";
}

/**
 * Accepts a raw 11-char YouTube video ID or full YouTube / Shorts / youtu.be URL
 * and returns a clean video ID, or "" when empty / unrecognizable.
 */
export function normalizeYouTubeVideoId(input?: string | null): string {
  const value = input?.trim() ?? "";
  if (!value) return "";

  if (YOUTUBE_ID_PATTERN.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const seg = url.pathname.split("/").filter(Boolean)[0] ?? "";
      return YOUTUBE_ID_PATTERN.test(seg) ? seg : "";
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const v = url.searchParams.get("v") ?? "";
      if (YOUTUBE_ID_PATTERN.test(v)) return v;

      const segments = url.pathname.split("/").filter(Boolean);
      const kind = segments[0];
      const candidate = segments[1] ?? "";
      if (
        (kind === "embed" || kind === "shorts" || kind === "live" || kind === "v") &&
        YOUTUBE_ID_PATTERN.test(candidate)
      ) {
        return candidate;
      }
    }
  } catch {
    // Not a valid URL; fall through to empty string.
  }

  return "";
}

export function normalizeVideoSourceId(
  sourceType: VideoSourceType,
  input?: string | null,
): string {
  return sourceType === "youtube"
    ? normalizeYouTubeVideoId(input)
    : normalizeDriveFileId(input);
}

export function getDrivePreviewUrl(id: string): string {
  return `https://drive.google.com/file/d/${id}/preview`;
}

export function getDriveViewUrl(id: string): string {
  return `https://drive.google.com/file/d/${id}/view`;
}

export function getYouTubeEmbedUrl(id: string): string {
  return `https://www.youtube.com/embed/${id}`;
}

export function getVideoEmbedUrl(
  sourceType: VideoSourceType,
  rawId?: string | null,
): string {
  const id = normalizeVideoSourceId(sourceType, rawId);
  if (!id) return "";
  return sourceType === "youtube" ? getYouTubeEmbedUrl(id) : getDrivePreviewUrl(id);
}

export function getVideoExternalUrl(
  sourceType: VideoSourceType,
  rawId?: string | null,
): string {
  const id = normalizeVideoSourceId(sourceType, rawId);
  if (!id) return "";
  return sourceType === "youtube" ? `https://youtu.be/${id}` : getDriveViewUrl(id);
}
