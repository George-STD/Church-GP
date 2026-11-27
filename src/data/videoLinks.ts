import { VIDEOS_BY_ID } from "@/data/videos";
import type { EpisodeId } from "@/types/theophany";

/**
 * Legacy compatibility map derived from `src/data/videos.ts`.
 * Add or edit episode video IDs (Google Drive or YouTube) in `src/data/videos.ts`.
 */
export const VIDEO_LINKS: Record<EpisodeId, string> = Object.fromEntries(
  (Object.keys(VIDEOS_BY_ID) as Array<`${EpisodeId}`>).map((key) => {
    const id = Number(key) as EpisodeId;
    return [id, VIDEOS_BY_ID[id].sourceId];
  }),
) as Record<EpisodeId, string>;

/** Public Google Drive link to the full research PDF (empty = not uploaded yet). */
export const RESEARCH_PDF_DRIVE_URL: string = "";

export function getEpisodeVideoId(id: EpisodeId): string {
  return VIDEOS_BY_ID[id].sourceId;
}
