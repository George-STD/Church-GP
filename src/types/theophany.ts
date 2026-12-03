/**
 * Domain model — «الظهورات الإلهية في العهد القديم»
 * Theophanies in the Old Testament.
 */

/* ───────────────────────── Shared primitives ───────────────────────── */

/** Episode IDs of the visual course (1..25). */
export type EpisodeId =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18
  | 19 | 20 | 21 | 22 | 23 | 24 | 25;

/** Chapter IDs of the written research (1..24). */
export type ChapterId =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
  | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16
  | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24;

export const EPISODE_COUNT = 25 as const;
export const CHAPTER_COUNT = 24 as const;

/** The two servants who prepared the project. */
export type Presenter = "george" | "mario";

/** A scripture reference, e.g. خروج ٣: ٢-٦. */
export interface BibleReference {
  /** Book name in Arabic, e.g. "التكوين". */
  book: string;
  chapter: number;
  verseStart: number;
  verseEnd?: number;
  /** Optional verbatim verse text (Van Dyck). */
  text?: string;
}

/** The visible or revelatory form through which the event occurred. */
export type TheophanyForm =
  | "trinitarian-counsel" // إعلان وعمل الثالوث القدوس
  | "angel-of-the-lord" // ملاك الرب / ملاك يهوه
  | "man" // هيئة إنسان / رجل
  | "fire" // نار / لهيب نار
  | "cloud" // سحاب / عمود السحاب
  | "glory" // المجد / البهاء الإلهي
  | "vision" // رؤيا نبوية
  | "dream" // حلم
  | "voice" // صوت إلهي
  | "incarnation"; // التجسد الإلهي الحقيقي في ملء الزمان

/** Broad biblical period used to group timeline events. */
export type BiblicalEra =
  | "creation" // فجر الخليقة
  | "patriarchs" // عصر الآباء البطاركة
  | "exodus" // موسى والخروج والبرية
  | "judges" // عصر القضاة
  | "kingdom" // عصر المملكة والأنبياء
  | "exile" // عصر السبي والرؤى النبوية الكبرى
  | "incarnation"; // ملء الزمان والتجسد الإلهي

/* ───────────────────────────── Course ───────────────────────────── */

export interface Unit {
  id: 1 | 2 | 3 | 4 | 5 | 6;
  slug: string;
  /** e.g. "الوحدة الأولى" */
  label: string;
  title: string;
  description: string;
  order: number;
  episodeIds: EpisodeId[];
}

export type ReferenceCategory = "biblical" | "patristic" | "liturgical" | "church-book";

export interface EpisodeReference {
  title: string;
  author?: string;
  details?: string;
  category: ReferenceCategory;
}

export interface Episode {
  id: EpisodeId;
  unitId: Unit["id"];
  slug: string;
  title: string;
  /** Approved editorial summary of the episode. */
  summary: string;
  /** Cleaned paragraphs from Scripts.docx / Church_Research.docx. */
  content: string[];
  /** Key Coptic Orthodox theological takeaways grounded in the research. */
  theologicalPoints?: string[];
  presenter?: Presenter;
  keyVerses: BibleReference[];
  forms?: TheophanyForm[];
  /** Cross-links into the written research chapters. */
  relatedChapterIds?: ChapterId[];
  /**
   * The Google Drive file ID is NOT stored here — it lives in
   * `src/data/videoLinks.ts` so it can be updated independently.
   */
}

/* ──────────────────────────── Timeline ──────────────────────────── */

export interface TimelineEvent {
  id: string;
  order: number;
  era: BiblicalEra;
  title: string;
  /** The person(s) who received the divine revelation/theophany. */
  recipient: string;
  location?: string;
  /** Approximate dating or period label, e.g. "نحو ٧٤٠ ق.م". */
  approxDate?: string;
  form: TheophanyForm;
  reference: BibleReference;
  description: string;
  theologicalSignificance: string;
  episodeId?: EpisodeId;
  chapterId?: ChapterId;
}

/* ─────────────────────────── Comparisons ─────────────────────────── */

export interface ComparisonSide {
  title: string;
  subtitle?: string;
  reference?: BibleReference;
}

export interface ComparisonCriterion {
  /** e.g. "المكان"، "الهيئة"، "الغاية" */
  label: string;
  first: string;
  second: string;
  /** Optional third column for 3-way theological comparisons. */
  third?: string;
}

export interface ComparisonCard {
  id: string;
  title: string;
  subtitle?: string;
  first: ComparisonSide;
  second: ComparisonSide;
  /** Optional third side (e.g. ملاك الرب vs الملاك المخلوق vs الخداع الشيطاني). */
  third?: ComparisonSide;
  criteria: ComparisonCriterion[];
  /** Coptic Orthodox theological conclusion drawn from the comparison. */
  conclusion: string;
  chapterIds?: ChapterId[];
  episodeIds?: EpisodeId[];
}

export interface ClarificationPoint {
  heading: string;
  body: string;
}

/** Structured Coptic Orthodox doctrinal clarification (e.g. Archangel Michael, Melchizedek). */
export interface OrthodoxClarification {
  id: string;
  title: string;
  question: string;
  verdict: string;
  points: ClarificationPoint[];
  keyVerses: BibleReference[];
  documentedSources: string[];
  chapterIds?: ChapterId[];
  episodeIds?: EpisodeId[];
}

/* ──────────────────────────── Research ──────────────────────────── */

export interface ResearchTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ResearchSection {
  id: string;
  title: string;
  page?: number;
  paragraphs: string[];
  table?: ResearchTable;
}

export interface ResearchChapter {
  id: ChapterId;
  /** e.g. "الفصل الأول" */
  label: string;
  title: string;
  startPage: number;
  summary: string;
  sections: ResearchSection[];
  keyVerses: BibleReference[];
  keywords: string[];
  relatedEpisodeIds?: EpisodeId[];
}

export interface ResearchIntroduction {
  title: string;
  subtitle: string;
  invocation: string;
  paragraphs: string[];
  orthodoxPillars: {
    title: string;
    body: string;
  }[];
}

export interface ResearchReference {
  id: number;
  title: string;
  author?: string;
  note?: string;
}

/* ────────────────────────────── Quiz ────────────────────────────── */

export type QuizDifficulty = "easy" | "medium" | "hard";

export interface QuizQuestion {
  id: number;
  question: string;
  options: [string, string, string, string];
  /** Zero-based index (0..3) of the correct option in `options`. */
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  reference: BibleReference;
  difficulty: QuizDifficulty;
  chapterId: ChapterId;
  episodeId?: EpisodeId;
}
