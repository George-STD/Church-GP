"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Columns2,
  PlayCircle,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import type { QuizDifficulty } from "@/types/theophany";
import { formatBibleRef } from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
import { CopticCross } from "@/components/ui/CopticCross";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";
import { VerseCard } from "@/components/ui/VerseCard";

type QuizPhase = "start" | "active" | "results";
type ReviewFilter = "all" | "missed";
type OptionIndex = 0 | 1 | 2 | 3;

const OPTION_INDICES: readonly OptionIndex[] = [0, 1, 2, 3];
const OPTION_LETTERS: Record<OptionIndex, string> = {
  0: "أ",
  1: "ب",
  2: "ج",
  3: "د",
};

const DIFFICULTY_META: Record<
  QuizDifficulty,
  { label: string; badgeClass: string }
> = {
  easy: {
    label: "مستوى تمهيدي",
    badgeClass:
      "border-emerald-600/30 bg-emerald-600/10 text-emerald-800 dark:border-emerald-400/30 dark:bg-emerald-500/15 dark:text-emerald-300",
  },
  medium: {
    label: "مستوى متوسط",
    badgeClass:
      "border-gold/45 bg-gold/15 text-gold-dark dark:border-gold/40 dark:bg-gold/15 dark:text-gold-light",
  },
  hard: {
    label: "مستوى متعمق",
    badgeClass:
      "border-crimson/35 bg-crimson/10 text-crimson dark:border-rose-400/35 dark:bg-rose-500/15 dark:text-rose-200",
  },
};

const BEST_SCORE_STORAGE_KEY = "theophanies-ot-quiz-best-score";
const BEST_SCORE_EVENT = "theophanies-ot-quiz-best-score-change";

function subscribeBestScore(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(BEST_SCORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(BEST_SCORE_EVENT, onStoreChange);
  };
}

function getBestScoreSnapshot(): number | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(BEST_SCORE_STORAGE_KEY);
    if (raw === null) return null;
    const parsed = Number.parseInt(raw, 10);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > QUIZ_QUESTIONS.length) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function getServerBestScoreSnapshot(): number | null {
  return null;
}

function persistBestScore(score: number): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(BEST_SCORE_STORAGE_KEY, String(score));
    window.dispatchEvent(new Event(BEST_SCORE_EVENT));
  } catch {
    // Gracefully ignore storage restrictions (e.g. private browsing).
  }
}

interface ScoreTier {
  badge: string;
  title: string;
  message: string;
  ringColorClass: string;
}

function getScoreTier(score: number, total: number): ScoreTier {
  const ratio = total > 0 ? score / total : 0;

  if (ratio >= 0.85) {
    return {
      badge: "امتياز لاهوتي",
      title: "مبارك اجتهادك! فهم أرثوذكسي راسخ",
      message:
        "أظهرت إلماماً عميقاً ودقيقاً بتعليم الكنيسة القبطية الأرثوذكسية حول الظهورات الإلهية في العهد القديم، وكيف أعدّ أقنوم الكلمة البشرية لسر التجسد الإلهي في ملء الزمان.",
      ringColorClass: "text-emerald-600 dark:text-emerald-400",
    };
  }

  if (ratio >= 0.65) {
    return {
      badge: "مستوى جيد جداً",
      title: "أساس أرثوذكسي متين وواعٍ",
      message:
        "نتيجة مشجعة جداً تعكس فهماً طيباً لمسار الظهورات الإلهية ومعانيها العقائدية. مراجعة سريعة للأسئلة التي لم توفَّق فيها ستُثبّت لديك التفاصيل الآبائية والكتابية.",
      ringColorClass: "text-gold-dark dark:text-gold",
    };
  }

  if (ratio >= 0.4) {
    return {
      badge: "خطوة طيبة",
      title: "بداية مباركة على طريق المعرفة",
      message:
        "أحسنت المحاولة! لديك حصيلة جيدة من المفاهيم الأساسية، وننصحك بمتابعة حلقات الكورس المرئي وتصفح المقارنات اللاهوتية ثم إعادة الاختبار لترسيخ الفهم.",
      ringColorClass: "text-lapis-light dark:text-gold-light",
    };
  }

  return {
    badge: "بداية الرحلة",
    title: "تعمّق في الكلمة واكتشف سر الظهورات",
    message:
      "كل خادم يبدأ بالتعلم والتأمل في كلمة الله وأقوال الآباء. ابدأ بمشاهدة حلقات الكورس المرئي أو قراءة فصول البحث، ثم عُد لاختبار فهمك من جديد وستلمس الفارق.",
    ringColorClass: "text-crimson dark:text-rose-400",
  };
}

const CLOSING_VERSE = {
  book: "يوحنا",
  chapter: 5,
  verseStart: 39,
  text: "فَتِّشُوا الْكُتُبَ لأَنَّكُمْ تَظُنُّونَ أَنَّ لَكُمْ فِيهَا حَيَاةً أَبَدِيَّةً. وَهِيَ الَّتِي تَشْهَدُ لِي.",
} as const;

export function TheologicalQuiz() {
  const total = QUIZ_QUESTIONS.length;
  const containerRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<QuizPhase>("start");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<OptionIndex | null>>(() =>
    Array<OptionIndex | null>(total).fill(null),
  );
  const [isNewBest, setIsNewBest] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");

  const bestScore = useSyncExternalStore(
    subscribeBestScore,
    getBestScoreSnapshot,
    getServerBestScoreSnapshot,
  );

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption: OptionIndex | null = answers[currentIndex] ?? null;
  const isAnswered = selectedOption !== null;
  const isCurrentCorrect =
    currentQuestion !== undefined &&
    isAnswered &&
    selectedOption === currentQuestion.correctIndex;

  const score = useMemo(
    () =>
      QUIZ_QUESTIONS.reduce<number>(
        (acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0),
        0,
      ),
    [answers],
  );

  const difficultyCounts = useMemo(() => {
    return QUIZ_QUESTIONS.reduce(
      (acc, q) => {
        acc[q.difficulty] += 1;
        return acc;
      },
      { easy: 0, medium: 0, hard: 0 },
    );
  }, []);

  const scrollToQuizTop = () => {
    containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleStart = () => {
    setAnswers(Array<OptionIndex | null>(total).fill(null));
    setCurrentIndex(0);
    setIsNewBest(false);
    setReviewOpen(false);
    setReviewFilter("all");
    setPhase("active");
    scrollToQuizTop();
  };

  const handleSelectOption = (optionIndex: OptionIndex) => {
    if (selectedOption !== null) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[currentIndex] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (!isAnswered) return;

    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      scrollToQuizTop();
      return;
    }

    const improvedPrevious = bestScore !== null && score > bestScore;
    if (bestScore === null || score > bestScore) {
      persistBestScore(score);
    }
    setIsNewBest(improvedPrevious);
    setPhase("results");
    scrollToQuizTop();
  };

  const percentage = Math.round((score / total) * 100);
  const missedCount = total - score;
  const progressPercent = ((currentIndex + (isAnswered ? 1 : 0)) / total) * 100;
  const tier = getScoreTier(score, total);

  // SVG ring metrics
  const ringRadius = 66;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference * (1 - percentage / 100);

  const reviewItems = useMemo(() => {
    return QUIZ_QUESTIONS.map((q, idx) => {
      const chosen: OptionIndex | null = answers[idx] ?? null;
      const correct = chosen === q.correctIndex;
      return { question: q, index: idx, chosen, correct };
    }).filter((item) => (reviewFilter === "missed" ? !item.correct : true));
  }, [answers, reviewFilter]);

  return (
    <section
      ref={containerRef}
      aria-label="الاختبار اللاهوتي التفاعلي"
      className="mx-auto max-w-4xl scroll-mt-24 px-4 pb-16 sm:px-6"
    >
      <AnimatePresence mode="wait">
        {/* ───────────────────────── START VIEW ───────────────────────── */}
        {phase === "start" && (
          <motion.div
            key="quiz-start"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-3xl border border-gold/35 bg-surface/95 p-6 shadow-md backdrop-blur-xs sm:p-10"
          >
            <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-lapis via-gold to-crimson" />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(198_146_54/0.11),transparent_58%)]"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-2xl text-center">
              <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-lapis-dark text-gold shadow-md ring-2 ring-gold/45">
                <CopticCross className="size-8" />
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                اختبار المراجعة الشاملة
              </span>

              <h2 className="mt-3 font-display text-2xl font-bold text-heading sm:text-3xl">
                مراجعة شاملة في عقيدة الظهورات الإلهية
              </h2>
              <p className="mt-3 text-base leading-relaxed text-muted">
                اختبر استيعابك لرحلة ظهورات يهوه في العهد القديم عبر{" "}
                <strong className="font-bold text-foreground">
                  {toArabicDigits(total)} سؤالاً
                </strong>{" "}
                أرثوذكسياً مستمداً مباشرة من البحث المكتوب وحلقات الكورس، مع شرح
                لاهوتي وشاهد كتابي فوري عقب كل إجابة.
              </p>

              {/* Overview stat cards */}
              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-gold/25 bg-background/80 p-4 shadow-2xs">
                  <p className="font-display text-2xl font-bold text-heading">
                    {toArabicDigits(total)}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-muted">
                    سؤالاً متعدد الاختيارات
                  </p>
                </div>
                <div className="rounded-2xl border border-gold/25 bg-background/80 p-4 shadow-2xs">
                  <p className="font-display text-2xl font-bold text-heading">
                    ٣ مستويات
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-muted">
                    {toArabicDigits(difficultyCounts.easy)} تمهيدي •{" "}
                    {toArabicDigits(difficultyCounts.medium)} متوسط •{" "}
                    {toArabicDigits(difficultyCounts.hard)} متعمق
                  </p>
                </div>
                <div className="rounded-2xl border border-gold/25 bg-background/80 p-4 shadow-2xs">
                  <p className="font-display text-2xl font-bold text-gold-dark dark:text-gold">
                    {bestScore !== null
                      ? `${toArabicDigits(bestScore)} / ${toArabicDigits(total)}`
                      : "—"}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-muted">
                    {bestScore !== null ? "أفضل نتيجة محفوظة" : "أول محاولة لك"}
                  </p>
                </div>
              </div>

              {bestScore !== null && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold text-gold-dark dark:text-gold-light">
                  <Trophy className="size-4 text-gold" aria-hidden="true" />
                  <span>
                    أفضل نتيجة سابقة لك:{" "}
                    {toArabicDigits(bestScore)} من {toArabicDigits(total)} (
                    {toArabicDigits(Math.round((bestScore / total) * 100))}٪)
                  </span>
                </div>
              )}

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleStart}
                  className="btn-primary w-full cursor-pointer px-8 py-3.5 text-base sm:w-auto"
                >
                  <span>ابدأ الاختبار الآن</span>
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ───────────────────────── ACTIVE VIEW ───────────────────────── */}
        {phase === "active" && currentQuestion && (
          <motion.div
            key="quiz-active"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Progress & Score Header */}
            <div className="rounded-2xl border border-gold/30 bg-surface/95 p-4 shadow-xs backdrop-blur-xs sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-l from-lapis to-lapis-light px-3.5 py-1 text-xs font-bold text-primary-foreground shadow-2xs ring-1 ring-gold/40">
                    سؤال {toArabicDigits(currentIndex + 1)} من{" "}
                    {toArabicDigits(total)}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
                      DIFFICULTY_META[currentQuestion.difficulty].badgeClass,
                    )}
                  >
                    {DIFFICULTY_META[currentQuestion.difficulty].label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-gold/12 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                    <Award className="size-3.5 text-gold" aria-hidden="true" />
                    <span>
                      النتيجة: {toArabicDigits(score)} / {toArabicDigits(total)}
                    </span>
                  </span>
                  {bestScore !== null && (
                    <span className="hidden items-center gap-1 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold text-muted sm:inline-flex">
                      <Trophy className="size-3.5 text-gold" aria-hidden="true" />
                      <span>الأفضل: {toArabicDigits(bestScore)}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Animated RTL Progress Bar */}
              <div
                className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-parchment-deep dark:bg-night"
                role="progressbar"
                aria-valuenow={Math.round(progressPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="نسبة التقدم في الاختبار"
              >
                <motion.div
                  className="h-full rounded-full bg-gradient-to-l from-lapis via-lapis-light to-gold"
                  initial={false}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* Question Card with Smooth Transition */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 18 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-gold/30 bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-8"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-lapis via-gold to-crimson" />

                {/* Question prompt */}
                <div className="mb-6">
                  <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-muted">
                    <BookOpen className="size-3.5 text-gold" aria-hidden="true" />
                    <span>
                      الفصل {toArabicDigits(currentQuestion.chapterId)}
                      {currentQuestion.episodeId
                        ? ` • الحلقة ${toArabicDigits(currentQuestion.episodeId)}`
                        : ""}
                    </span>
                  </div>
                  <h2 className="font-display text-xl leading-relaxed font-bold text-heading sm:text-2xl">
                    {currentQuestion.question}
                  </h2>
                </div>

                {/* 4 Selectable Option Cards */}
                <div
                  className="space-y-3"
                  role="radiogroup"
                  aria-label="خيارات الإجابة"
                >
                  {OPTION_INDICES.map((idx) => {
                    const optionText = currentQuestion.options[idx];
                    const isSelected = selectedOption === idx;
                    const isCorrectOption = idx === currentQuestion.correctIndex;

                    let cardStyle =
                      "border-border bg-background/60 hover:border-gold hover:bg-gold/[0.06]";
                    let letterStyle =
                      "border-gold/40 bg-surface text-heading group-hover:border-gold group-hover:bg-gold/15";

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle =
                          "border-emerald-600/75 bg-emerald-50/90 shadow-xs dark:border-emerald-400/70 dark:bg-emerald-950/35";
                        letterStyle =
                          "border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-night";
                      } else if (isSelected) {
                        cardStyle =
                          "border-crimson/75 bg-rose-50/90 shadow-xs dark:border-rose-400/70 dark:bg-rose-950/35";
                        letterStyle =
                          "border-crimson bg-crimson text-white dark:border-rose-400 dark:bg-rose-500 dark:text-night";
                      } else {
                        cardStyle =
                          "border-border/60 bg-background/30 opacity-55";
                        letterStyle =
                          "border-border bg-surface/60 text-muted";
                      }
                    }

                    return (
                      <button
                        key={OPTION_LETTERS[idx]}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        disabled={isAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={cn(
                          "group flex w-full items-start gap-3.5 rounded-2xl border p-4 text-start transition-all duration-200",
                          !isAnswered && "cursor-pointer active:scale-[0.995]",
                          isAnswered && "cursor-default",
                          cardStyle,
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl border font-display text-base font-bold transition-colors",
                            letterStyle,
                          )}
                        >
                          {isAnswered && isCorrectOption ? (
                            <CheckCircle2 className="size-5" aria-hidden="true" />
                          ) : isAnswered && isSelected ? (
                            <XCircle className="size-5" aria-hidden="true" />
                          ) : (
                            OPTION_LETTERS[idx]
                          )}
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm leading-relaxed font-medium text-foreground sm:text-base">
                            {optionText}
                          </p>
                          {isAnswered && isCorrectOption && (
                            <span className="mt-1.5 inline-block text-xs font-bold text-emerald-700 dark:text-emerald-300">
                              {isSelected
                                ? "إجابتك — صحيحة"
                                : "الإجابة الصحيحة"}
                            </span>
                          )}
                          {isAnswered && isSelected && !isCorrectOption && (
                            <span className="mt-1.5 inline-block text-xs font-bold text-crimson dark:text-rose-300">
                              إجابتك المختارة
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Editorial Orthodox Feedback Box */}
                <AnimatePresence>
                  {isAnswered && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "mt-7 rounded-2xl border border-s-4 p-5 sm:p-6",
                        isCurrentCorrect
                          ? "border-emerald-600/35 border-s-emerald-600 bg-emerald-50/60 dark:border-emerald-400/25 dark:border-s-emerald-400 dark:bg-emerald-950/20"
                          : "border-crimson/35 border-s-crimson bg-crimson/[0.04] dark:border-rose-400/25 dark:border-s-rose-400 dark:bg-rose-950/20",
                      )}
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex items-center gap-2.5">
                        {isCurrentCorrect ? (
                          <CheckCircle2
                            className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <XCircle
                            className="size-5 shrink-0 text-crimson dark:text-rose-400"
                            aria-hidden="true"
                          />
                        )}
                        <h3
                          className={cn(
                            "font-sans text-base font-bold",
                            isCurrentCorrect
                              ? "text-emerald-800 dark:text-emerald-300"
                              : "text-crimson dark:text-rose-300",
                          )}
                        >
                          {isCurrentCorrect
                            ? "إجابة صحيحة — أحسنت!"
                            : "إجابة غير دقيقة — إليك التوضيح الأرثوذكسي"}
                        </h3>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
                        {currentQuestion.explanation}
                      </p>

                      <div className="mt-4">
                        <VerseCard
                          reference={currentQuestion.reference}
                          compact
                        />
                      </div>

                      <div className="mt-6 flex justify-end">
                        <button
                          type="button"
                          onClick={handleNext}
                          className="btn-primary cursor-pointer px-6 py-3 text-sm sm:text-base"
                        >
                          {currentIndex < total - 1 ? (
                            <>
                              <span>السؤال التالي</span>
                              <ArrowLeft className="size-4" aria-hidden="true" />
                            </>
                          ) : (
                            <>
                              <Trophy className="size-4 text-gold-light" aria-hidden="true" />
                              <span>عرض النتيجة</span>
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {/* ───────────────────────── RESULTS VIEW ───────────────────────── */}
        {phase === "results" && (
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            {/* Score Hero Card */}
            <div className="relative overflow-hidden rounded-3xl border border-gold/40 bg-surface/95 p-6 shadow-md backdrop-blur-xs sm:p-10">
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-lapis via-gold to-crimson" />
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(198_146_54/0.11),transparent_58%)]"
                aria-hidden="true"
              />

              <div className="relative flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
                {/* Animated Score Ring */}
                <div className="relative flex shrink-0 items-center justify-center">
                  <svg
                    width="164"
                    height="164"
                    viewBox="0 0 164 164"
                    className="-rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="82"
                      cy="82"
                      r={ringRadius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      className="text-parchment-deep dark:text-night"
                    />
                    <motion.circle
                      cx="82"
                      cy="82"
                      r={ringRadius}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={ringCircumference}
                      initial={{ strokeDashoffset: ringCircumference }}
                      animate={{ strokeDashoffset: ringDashOffset }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                      className={tier.ringColorClass}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-display text-4xl font-bold text-heading">
                      {toArabicDigits(percentage)}٪
                    </span>
                    <span className="mt-0.5 text-xs font-bold text-muted">
                      {toArabicDigits(score)} من {toArabicDigits(total)}
                    </span>
                  </div>
                </div>

                {/* Tiered Orthodox Message */}
                <div className="flex-1 text-center md:text-start">
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                      <Award className="size-3.5 text-gold" aria-hidden="true" />
                      {tier.badge}
                    </span>
                    {isNewBest && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/15 px-3.5 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        رقم قياسي جديد!
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold text-heading sm:text-3xl">
                    {tier.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {tier.message}
                  </p>
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="relative mt-8 grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-600/25 bg-emerald-50/60 p-4 dark:border-emerald-400/20 dark:bg-emerald-950/20">
                  <CheckCircle2
                    className="size-6 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-xl font-bold text-emerald-800 dark:text-emerald-300">
                      {toArabicDigits(score)}
                    </p>
                    <p className="text-xs font-semibold text-muted">
                      إجابات صحيحة
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-crimson/25 bg-crimson/[0.04] p-4 dark:border-rose-400/20 dark:bg-rose-950/20">
                  <XCircle
                    className="size-6 shrink-0 text-crimson dark:text-rose-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-xl font-bold text-crimson dark:text-rose-300">
                      {toArabicDigits(missedCount)}
                    </p>
                    <p className="text-xs font-semibold text-muted">
                      تحتاج إلى مراجعة
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-gold/35 bg-gold/10 p-4">
                  <Trophy
                    className="size-6 shrink-0 text-gold-dark dark:text-gold"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-xl font-bold text-gold-dark dark:text-gold-light">
                      {toArabicDigits(Math.max(bestScore ?? score, score))} /{" "}
                      {toArabicDigits(total)}
                    </p>
                    <p className="text-xs font-semibold text-muted">
                      أفضل نتيجة محفوظة
                    </p>
                  </div>
                </div>
              </div>

              <OrnamentDivider className="my-7" />

              {/* Action Buttons & Quick Links */}
              <div className="relative flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="btn-primary cursor-pointer"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  <span>إعادة الاختبار</span>
                </button>

                <Link href="/course" className="btn-secondary">
                  <PlayCircle className="size-4 text-gold" aria-hidden="true" />
                  <span>الكورس المرئي</span>
                </Link>

                <Link href="/comparisons" className="btn-secondary">
                  <Columns2 className="size-4 text-gold" aria-hidden="true" />
                  <span>المقارنات اللاهوتية</span>
                </Link>
              </div>
            </div>

            <VerseCard reference={CLOSING_VERSE} />

            {/* Collapsible Review Section */}
            <div className="overflow-hidden rounded-3xl border border-gold/30 bg-surface/95 shadow-xs backdrop-blur-xs">
              <button
                type="button"
                onClick={() => setReviewOpen((open) => !open)}
                aria-expanded={reviewOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-start transition hover:bg-gold/[0.05] sm:px-7"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-lapis/10 text-lapis dark:bg-gold/15 dark:text-gold">
                    <BookOpen className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-heading">
                      مراجعة إجاباتك
                    </h3>
                    <p className="text-xs text-muted">
                      عرض الأسئلة الـ {toArabicDigits(total)} كاملة مع الشرح
                      الأرثوذكسي والشاهد الكتابي
                      {missedCount > 0
                        ? ` (${toArabicDigits(missedCount)} تحتاج مراجعة)`
                        : " — أجبت عن جميع الأسئلة بنجاح!"}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 text-gold transition-transform duration-300",
                    reviewOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {reviewOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden border-t border-border"
                  >
                    <div className="space-y-4 p-5 sm:p-7">
                      {missedCount > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setReviewFilter("all")}
                            className={cn(
                              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition",
                              reviewFilter === "all"
                                ? "bg-primary text-primary-foreground shadow-xs ring-1 ring-gold/40"
                                : "border border-border bg-background text-muted hover:border-gold hover:text-foreground",
                            )}
                          >
                            الكل ({toArabicDigits(total)})
                          </button>
                          <button
                            type="button"
                            onClick={() => setReviewFilter("missed")}
                            className={cn(
                              "cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition",
                              reviewFilter === "missed"
                                ? "bg-crimson text-parchment shadow-xs dark:bg-rose-600"
                                : "border border-border bg-background text-muted hover:border-gold hover:text-foreground",
                            )}
                          >
                            الأسئلة التي أخطأت فيها ({toArabicDigits(missedCount)})
                          </button>
                        </div>
                      )}

                      <ol className="space-y-4">
                        {reviewItems.map(({ question: q, index, chosen, correct }) => (
                          <li
                            key={q.id}
                            className={cn(
                              "rounded-2xl border p-4 sm:p-5",
                              correct
                                ? "border-emerald-600/30 bg-emerald-50/35 dark:border-emerald-400/20 dark:bg-emerald-950/15"
                                : "border-crimson/35 bg-crimson/[0.04] dark:border-rose-400/35 dark:bg-rose-950/20",
                            )}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-bold text-muted">
                                سؤال {toArabicDigits(index + 1)} • الفصل{" "}
                                {toArabicDigits(q.chapterId)}
                              </span>
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold",
                                  correct
                                    ? "bg-emerald-600/15 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300"
                                    : "bg-crimson/15 text-crimson dark:bg-rose-500/25 dark:text-rose-200",
                                )}
                              >
                                {correct ? (
                                  <>
                                    <CheckCircle2 className="size-3.5" aria-hidden="true" />
                                    إجابة صحيحة
                                  </>
                                ) : (
                                  <>
                                    <XCircle className="size-3.5" aria-hidden="true" />
                                    تحتاج مراجعة
                                  </>
                                )}
                              </span>
                            </div>

                            <h4 className="mt-2 font-display text-lg font-bold text-heading">
                              {q.question}
                            </h4>

                            <div className="mt-3 space-y-2 text-sm">
                              {!correct && chosen !== null && (
                                <div className="rounded-xl border border-crimson/30 bg-rose-50/80 px-3.5 py-2.5 text-rose-900 dark:border-rose-400/30 dark:bg-rose-950/30 dark:text-rose-200">
                                  <span className="font-bold">
                                    إجابتك ({OPTION_LETTERS[chosen]}):{" "}
                                  </span>
                                  <span>{q.options[chosen]}</span>
                                </div>
                              )}

                              <div className="rounded-xl border border-emerald-600/35 bg-emerald-50/80 px-3.5 py-2.5 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200">
                                <span className="font-bold">
                                  الإجابة الصحيحة ({OPTION_LETTERS[q.correctIndex]}):{" "}
                                </span>
                                <span>{q.options[q.correctIndex]}</span>
                              </div>
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-foreground">
                              {q.explanation}
                            </p>

                            <div className="mt-3 rounded-xl border border-gold/25 border-s-[3px] border-s-gold bg-surface/90 px-4 py-2.5">
                              {q.reference.text && (
                                <p className="font-display text-base leading-relaxed text-foreground">
                                  «{q.reference.text}»
                                </p>
                              )}
                              <p className="verse-ref mt-1">
                                — {formatBibleRef(q.reference)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
