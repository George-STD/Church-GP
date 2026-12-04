import type { EpisodeId } from "@/types/theophany";
import {
  normalizeVideoSourceId,
  type VideoAspectRatio,
  type VideoSourceType,
} from "@/lib/video";

export interface VideoEntry {
  /** Matches the course episode ID (1..25). */
  id: EpisodeId;
  /** Episode title displayed in player captions and accessibility labels. */
  title: string;
  /** Course unit / section this video belongs to. */
  section: string;
  /** Responsive aspect ratio — defaults to vertical "9:16" (switchable to "16:9" per video). */
  aspectRatio: VideoAspectRatio;
  /** Hosting provider: Google Drive ("gdrive") or YouTube / Shorts ("youtube"). */
  sourceType: VideoSourceType;
  /**
   * Paste either the raw ID or the full share link:
   * - Google Drive: FILE_ID or https://drive.google.com/file/d/<FILE_ID>/view?usp=sharing
   *   (Make sure Drive sharing is set to "Anyone with the link".)
   * - YouTube / Shorts: VIDEO_ID or https://youtu.be/<VIDEO_ID> or https://youtube.com/shorts/<VIDEO_ID>
   *
   * Leave empty ("") to display the clean fallback placeholder UI.
   */
  sourceId: string;
}

/**
 * Centralized Video Registry — «الظهورات الإلهية في العهد القديم»
 *
 * All 25 course episodes mapped to their verified Google Drive video IDs (9:16).
 */
export const VIDEOS: readonly VideoEntry[] = [
  /* ──────────────── الوحدة الأولى: الأساس اللاهوتي ──────────────── */
  {
    id: 1,
    title: "هل يستطيع الإنسان أن يرى الله غير المرئي؟",
    section: "الوحدة الأولى: الأساس اللاهوتي",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1ejaM8CxpCeGaE5SagNlWGluWEBQdrWkO",
  },
  {
    id: 2,
    title: "يهوه قادر أن يتجلى لأصفيائه",
    section: "الوحدة الأولى: الأساس اللاهوتي",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1c_2pI0AOkMFlXAJphgJpegNcw1OvlfC_",
  },
  {
    id: 3,
    title: "الثالوث وظهورات يهوه",
    section: "الوحدة الأولى: الأساس اللاهوتي",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1MAU_5pElpkqojhgQQxqv11Bt84FfL5r0",
  },
  {
    id: 4,
    title: "ظهورات يهوه الرب الإله في العهد القديم",
    section: "الوحدة الأولى: الأساس اللاهوتي",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1SQp0QIyM2uIoG6SsP4tyIfJ-ScHItO22",
  },

  /* ──────────────── الوحدة الثانية: عصر الآباء البطاركة ──────────────── */
  {
    id: 5,
    title: "أول ظهورات يهوه لأبرام وضيافة إبراهيم عند بلوطات مَمْرا",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1SmfQWZqP4R4YfLqEt_3qjiHWnPYGZl1q",
  },
  {
    id: 6,
    title: "الظهور الإلهي عند قطع الله ميثاقاً مع إبراهيم",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1jC1UYBJyQnbJacJNEKEg3dv8Y-MIgele",
  },
  {
    id: 7,
    title: "ظهور الله لهاجر في هيئة «ملاك الرب»",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1r4jW15J_JDArKsRI6XnIcTjvS6IzzzpK",
  },
  {
    id: 8,
    title: "ظهور يهوه لإسحق مرتين",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1T8zOZbgnfbVOjF3ciwIpDXZ1bh47oSsS",
  },
  {
    id: 9,
    title: "ظهور يهوه ليعقوب أول مرة (سلم بيت إيل)",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1VC4MlZFEZ3SlD1JW3LEv_wdLI6imV8k_",
  },
  {
    id: 10,
    title: "ظهور الله ليعقوب ثاني مرة (في حاران)",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1kwZ_XtNqRBs0zfcX6A0pjFXEh_-Q4wqi",
  },
  {
    id: 11,
    title: "ظهور الله ليعقوب للمرة الثالثة (مصارعة فنيئيل)",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1MxdfPAc5FtvIkicy78jLxy4AQRcxB15M",
  },
  {
    id: 12,
    title: "حديث يهوه عن ظهوراته لإبراهيم وإسحق ويعقوب",
    section: "الوحدة الثانية: عصر الآباء البطاركة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1CL_pAP33tniqcmymZws2uObAl7XeWPOK",
  },

  /* ──────────────── الوحدة الثالثة: موسى والخروج وسيناء ──────────────── */
  {
    id: 13,
    title: "ظهور الله لموسى مرات أخرى كثيرة ومعاينته لمجده",
    section: "الوحدة الثالثة: موسى والخروج وسيناء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "19X6czlD5rn6-guWrTYHd2dmYjxaE73Fk",
  },
  {
    id: 14,
    title: "ظهورات الله لشعب إسرائيل في هيئة عمود السحاب وعمود النار",
    section: "الوحدة الثالثة: موسى والخروج وسيناء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1pGYn6DQUwWCQEbYSyrnyE9MSHJtgOI8v",
  },
  {
    id: 15,
    title: "حلول الله في مسكن خيمة الاجتماع",
    section: "الوحدة الثالثة: موسى والخروج وسيناء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1_083kXx5Bcgxj7NZoJ2xk-07Y3IDny_3",
  },
  {
    id: 16,
    title: "ظهور الله بمجده لموسى وللشعب على جبل سيناء كنار آكلة",
    section: "الوحدة الثالثة: موسى والخروج وسيناء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1rJ34qL5cu62nAxeCSj7EAnELYZGhdPNB",
  },

  /* ──────────────── الوحدة الرابعة: القضاة والملوك والأنبياء ──────────────── */
  {
    id: 17,
    title: "ظهور الله لإيليا على جبل حوريب",
    section: "الوحدة الرابعة: القضاة والملوك والأنبياء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "16YxqM9F8vpX473brg9sznsFpbvC-l-LK",
  },
  {
    id: 18,
    title: "ظهور يهوه لجدعون في هيئة «ملاك الرب»",
    section: "الوحدة الرابعة: القضاة والملوك والأنبياء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1nIZBy-TFkMstYYOG9cRBS0ui4k3Ln5YS",
  },
  {
    id: 19,
    title: "ظهور يهوه لسليمان الملك في الحلم مرتين",
    section: "الوحدة الرابعة: القضاة والملوك والأنبياء",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1kBSuJz0IUKo9TrTiEG3CrAckZ-KB4ECa",
  },

  /* ──────────────── الوحدة الخامسة: الرؤى النبوية الكبرى ──────────────── */
  {
    id: 20,
    title: "إشعياء النبي يرى «رب الجنود (يهوه صباؤوت)»",
    section: "الوحدة الخامسة: الرؤى النبوية الكبرى",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "17YzHoc_lxKrIPSu8g4BHfqRu6KO4VCSi",
  },
  {
    id: 21,
    title: "لمن كانت تُرفع تسبحة السرافيم ثلاثية التقديس؟",
    section: "الوحدة الخامسة: الرؤى النبوية الكبرى",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "194OSYU4wfAxz-eQWhB97xABHpAzbG4W9",
  },
  {
    id: 22,
    title: "حزقيال النبي يرى مجد يهوه مرات كثيرة",
    section: "الوحدة الخامسة: الرؤى النبوية الكبرى",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "16oFai7XbSnImCAXl0ehcceaZkGMxgV9E",
  },
  {
    id: 23,
    title: "دانيال النبي يرى «القديم الأيام» جالساً على العرش",
    section: "الوحدة الخامسة: الرؤى النبوية الكبرى",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1zaUX7IuqH6vJxjeUdJ2ar9EdVS4wjOa2",
  },

  /* ──────────────── الوحدة السادسة: الروح القدس والخاتمة ──────────────── */
  {
    id: 24,
    title: "أين الروح القدس في العهد القديم؟ (الخلق والنبوة)",
    section: "الوحدة السادسة: الروح القدس في العهد القديم والخاتمة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "16L4hcgOIcWUuFAu8YfE0rAHgbl013FcZ",
  },
  {
    id: 25,
    title: "عمل الروح القدس في قادة الشعب وخاتمة الظهورات الإلهية",
    section: "الوحدة السادسة: الروح القدس في العهد القديم والخاتمة",
    aspectRatio: "9:16",
    sourceType: "gdrive",
    sourceId: "1idv-n7YkOVGqn-m8W5JHPEkOT9zTVVIL",
  },
];

export const VIDEOS_BY_ID: Record<EpisodeId, VideoEntry> = Object.fromEntries(
  VIDEOS.map((entry) => [entry.id, entry]),
) as Record<EpisodeId, VideoEntry>;

export function getVideoById(id: EpisodeId): VideoEntry {
  return VIDEOS_BY_ID[id];
}

export function hasVideoSource(id: EpisodeId): boolean {
  const entry = VIDEOS_BY_ID[id];
  return Boolean(normalizeVideoSourceId(entry.sourceType, entry.sourceId));
}
