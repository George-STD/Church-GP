"use client";

import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronDown, RotateCcw, XCircle } from "lucide-react";
import { QUIZ_QUESTIONS } from "@/data/quiz";
import type { QuizDifficulty } from "@/types/theophany";
import { formatBibleRef } from "@/lib/format";
import { cn, toArabicDigits } from "@/lib/utils";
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

const DIFFICULTY_LABELS: Record<QuizDifficulty, string> = {
  easy: "مستوى تمهيدي",
  medium: "مستوى متوسط",
  hard: "مستوى متعمق",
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
      ringColorClass: "text-gold-dark dark:text-gold-light",
    };
  }

  return {
    badge: "بداية الرحلة",
    title: "تعمّق في الكلمة واكتشف سر الظهورات",
    message:
      "كل خادم يبدأ بالتعلم والتأمل في كلمة الله وأقوال الآباء. ابدأ بمشاهدة حلقات الكورس المرئي أو قراءة فصول البحث، ثم عُد لاختبار فهمك من جديد وستلمس الفارق.",
    ringColorClass: "text-burgundy dark:text-rose-400",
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="panel p-6 sm:p-10"
          >
            <div className="space-y-4">
              <p className="eyebrow">اختبار المراجعة الشاملة</p>
              <h2 className="font-display text-2xl font-bold text-heading sm:text-3xl">
                مراجعة شاملة في عقيدة الظهورات الإلهية
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-muted">
                اختبر استيعابك لرحلة ظهورات يهوه في العهد القديم عبر{" "}
                <strong className="font-semibold text-foreground">
                  {toArabicDigits(total)} سؤالاً
                </strong>{" "}
                أرثوذكسياً مستمداً مباشرة من البحث المكتوب وحلقات الكورس، مع شرح
                لاهوتي وشاهد كتابي فوري عقب كل إجابة.
              </p>
            </div>

            {/* Divided Stats Row */}
            <div className="mt-7 grid border-y border-border sm:grid-cols-3">
              <div className="border-b border-border py-4 sm:border-b-0 sm:pe-5">
                <p className="font-display text-2xl font-bold text-heading">
                  {toArabicDigits(total)}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-muted">
                  سؤالاً متعدد الاختيارات
                </p>
              </div>
              <div className="border-b border-border py-4 sm:border-s sm:border-b-0 sm:px-5">
                <p className="font-display text-2xl font-bold text-heading">
                  ٣ مستويات
                </p>
                <p className="mt-0.5 text-xs font-semibold text-muted">
                  {toArabicDigits(difficultyCounts.easy)} تمهيدي ·{" "}
                  {toArabicDigits(difficultyCounts.medium)} متوسط ·{" "}
                  {toArabicDigits(difficultyCounts.hard)} متعمق
                </p>
              </div>
              <div className="py-4 sm:border-s sm:ps-5">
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
              <p className="mt-5 text-sm text-muted">
                أفضل نتيجة سابقة لك:{" "}
                <strong className="text-heading">
                  {toArabicDigits(bestScore)} من {toArabicDigits(total)}
                </strong>{" "}
                ({toArabicDigits(Math.round((bestScore / total) * 100))}٪)
              </p>
            )}

            <div className="mt-7">
              <button
                type="button"
                onClick={handleStart}
                className="btn-primary w-full cursor-pointer px-7 py-3 text-base sm:w-auto"
              >
                ابدأ الاختبار الآن ←
              </button>
            </div>
          </motion.div>
        )}

        {/* ───────────────────────── ACTIVE VIEW ───────────────────────── */}
        {phase === "active" && currentQuestion && (
          <motion.div
            key="quiz-active"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Progress & Score Header */}
            <div className="panel p-4 sm:p-5">
              <p className="text-sm text-muted">
                <strong className="font-semibold text-heading">
                  سؤال {toArabicDigits(currentIndex + 1)} من {toArabicDigits(total)}
                </strong>
                {" · "}
                <span>{DIFFICULTY_LABELS[currentQuestion.difficulty]}</span>
                {" · "}
                <span>
                  النتيجة {toArabicDigits(score)}/{toArabicDigits(total)}
                </span>
                {bestScore !== null && ` · الأفضل ${toArabicDigits(bestScore)}`}
              </p>

              {/* Solid Progress Bar */}
              <div
                className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-border"
                role="progressbar"
                aria-valuenow={Math.round(progressPercent)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="نسبة التقدم في الاختبار"
              >
                <div
                  style={{ width: `${progressPercent}%` }}
                  className="h-full rounded-full bg-primary transition-[width] duration-300 dark:bg-gold"
                />
              </div>
            </div>

            {/* Question Card (Opacity-only transition) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="panel p-5 sm:p-8"
              >
                {/* Question prompt */}
                <div className="mb-6">
                  <p className="mb-2 text-xs text-muted">
                    الفصل {toArabicDigits(currentQuestion.chapterId)}
                    {currentQuestion.episodeId
                      ? ` · الحلقة ${toArabicDigits(currentQuestion.episodeId)}`
                      : ""}
                  </p>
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
                      "border-border bg-surface hover:border-foreground/30";

                    if (isAnswered) {
                      if (isCorrectOption) {
                        cardStyle =
                          "border-emerald-600 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-950/30";
                      } else if (isSelected) {
                        cardStyle =
                          "border-rose-700 bg-rose-50 dark:border-rose-500 dark:bg-rose-950/30";
                      } else {
                        cardStyle = "border-border bg-surface opacity-50";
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
                          "flex w-full items-start gap-3.5 rounded-md border p-4 text-start transition-colors",
                          !isAnswered ? "cursor-pointer" : "cursor-default",
                          cardStyle,
                        )}
                      >
                        <span className="mt-0.5 flex w-6 shrink-0 items-center justify-center font-display text-lg font-bold text-muted">
                          {isAnswered && isCorrectOption ? (
                            <CheckCircle2
                              className="size-5 text-emerald-700 dark:text-emerald-400"
                              aria-hidden="true"
                            />
                          ) : isAnswered && isSelected ? (
                            <XCircle
                              className="size-5 text-rose-700 dark:text-rose-400"
                              aria-hidden="true"
                            />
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
                            <span className="mt-1.5 inline-block text-xs font-bold text-rose-800 dark:text-rose-300">
                              إجابتك المختارة
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Editorial Orthodox Feedback Block */}
                {isAnswered && (
                  <div
                    className={cn(
                      "mt-7 border-s-2 ps-5",
                      isCurrentCorrect
                        ? "border-emerald-600 dark:border-emerald-400"
                        : "border-burgundy dark:border-rose-400",
                    )}
                    role="status"
                    aria-live="polite"
                  >
                    <h3
                      className={cn(
                        "font-sans text-base font-bold",
                        isCurrentCorrect
                          ? "text-emerald-800 dark:text-emerald-300"
                          : "text-burgundy dark:text-rose-300",
                      )}
                    >
                      {isCurrentCorrect
                        ? "إجابة صحيحة — أحسنت!"
                        : "إجابة غير دقيقة — إليك التوضيح الأرثوذكسي"}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-foreground sm:text-base">
                      {currentQuestion.explanation}
                    </p>

                    <div className="mt-4">
                      <VerseCard reference={currentQuestion.reference} compact />
                    </div>

                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="btn-primary cursor-pointer"
                      >
                        {currentIndex < total - 1 ? "السؤال التالي ←" : "عرض النتيجة ←"}
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {/* ───────────────────────── RESULTS VIEW ───────────────────────── */}
        {phase === "results" && (
          <motion.div
            key="quiz-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-8"
          >
            {/* Score Hero Card */}
            <div className="panel p-6 sm:p-10">
              <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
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
                      className="text-border"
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
                      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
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
                <div className="flex-1 text-start">
                  <p className="eyebrow">{tier.badge}</p>
                  {isNewBest && (
                    <p className="mt-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      رقم قياسي جديد!
                    </p>
                  )}

                  <h2 className="mt-2 font-display text-2xl font-bold text-heading sm:text-3xl">
                    {tier.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                    {tier.message}
                  </p>
                </div>
              </div>

              {/* Divided Metrics Row */}
              <div className="mt-8 grid border-y border-border sm:grid-cols-3">
                <div className="border-b border-border py-4 sm:border-b-0 sm:pe-5">
                  <p className="font-display text-2xl font-bold text-emerald-700 dark:text-emerald-400">
                    {toArabicDigits(score)}
                  </p>
                  <p className="text-xs font-semibold text-muted">إجابات صحيحة</p>
                </div>

                <div className="border-b border-border py-4 sm:border-s sm:border-b-0 sm:px-5">
                  <p className="font-display text-2xl font-bold text-burgundy dark:text-rose-300">
                    {toArabicDigits(missedCount)}
                  </p>
                  <p className="text-xs font-semibold text-muted">تحتاج إلى مراجعة</p>
                </div>

                <div className="py-4 sm:border-s sm:ps-5">
                  <p className="font-display text-2xl font-bold text-gold-dark dark:text-gold">
                    {toArabicDigits(Math.max(bestScore ?? score, score))} /{" "}
                    {toArabicDigits(total)}
                  </p>
                  <p className="text-xs font-semibold text-muted">أفضل نتيجة محفوظة</p>
                </div>
              </div>

              {/* Action Buttons & Quick Links */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleStart}
                  className="btn-primary cursor-pointer"
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  <span>إعادة الاختبار</span>
                </button>

                <Link href="/course" className="btn-secondary">
                  الكورس المرئي
                </Link>

                <Link href="/comparisons" className="btn-secondary">
                  المقارنات اللاهوتية
                </Link>
              </div>
            </div>

            <VerseCard reference={CLOSING_VERSE} />

            {/* Collapsible Review Section */}
            <div className="panel overflow-hidden">
              <button
                type="button"
                onClick={() => setReviewOpen((open) => !open)}
                aria-expanded={reviewOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-start transition-colors hover:bg-foreground/[0.02] sm:px-7"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-heading">
                    مراجعة إجاباتك
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">
                    عرض الأسئلة الـ {toArabicDigits(total)} كاملة مع الشرح الأرثوذكسي
                    والشاهد الكتابي
                    {missedCount > 0
                      ? ` (${toArabicDigits(missedCount)} تحتاج مراجعة)`
                      : " — أجبت عن جميع الأسئلة بنجاح!"}
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "size-5 shrink-0 text-gold-dark transition-transform duration-200 dark:text-gold",
                    reviewOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {reviewOpen && (
                <div className="space-y-5 border-t border-border p-5 sm:p-7">
                  {missedCount > 0 && (
                    <div
                      role="tablist"
                      aria-label="تصفية مراجعة الأسئلة"
                      className="flex flex-wrap gap-x-6 gap-y-2 border-b border-border"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={reviewFilter === "all"}
                        onClick={() => setReviewFilter("all")}
                        className={cn(
                          "-mb-px cursor-pointer border-b-2 pb-2 text-xs font-semibold transition-colors sm:text-sm",
                          reviewFilter === "all"
                            ? "border-primary text-heading dark:border-gold"
                            : "border-transparent text-muted hover:text-foreground",
                        )}
                      >
                        الكل ({toArabicDigits(total)})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={reviewFilter === "missed"}
                        onClick={() => setReviewFilter("missed")}
                        className={cn(
                          "-mb-px cursor-pointer border-b-2 pb-2 text-xs font-semibold transition-colors sm:text-sm",
                          reviewFilter === "missed"
                            ? "border-primary text-heading dark:border-gold"
                            : "border-transparent text-muted hover:text-foreground",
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
                          "rounded-md border p-4 sm:p-5",
                          correct
                            ? "border-emerald-600/35 bg-emerald-50/40 dark:border-emerald-500/30 dark:bg-emerald-950/15"
                            : "border-burgundy/40 bg-burgundy/[0.03] dark:border-rose-400/35 dark:bg-rose-950/20",
                        )}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-muted">
                            سؤال {toArabicDigits(index + 1)} · الفصل{" "}
                            {toArabicDigits(q.chapterId)}
                          </span>
                          <span
                            className={cn(
                              "font-bold",
                              correct
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-burgundy dark:text-rose-300",
                            )}
                          >
                            {correct ? "إجابة صحيحة" : "تحتاج مراجعة"}
                          </span>
                        </div>

                        <h4 className="mt-2 font-display text-lg font-bold text-heading">
                          {q.question}
                        </h4>

                        <div className="mt-3 space-y-2 text-sm">
                          {!correct && chosen !== null && (
                            <div className="rounded-md border border-rose-700/30 bg-rose-50/75 px-3.5 py-2.5 text-rose-900 dark:border-rose-400/30 dark:bg-rose-950/30 dark:text-rose-200">
                              <span className="font-bold">
                                إجابتك ({OPTION_LETTERS[chosen]}):{" "}
                              </span>
                              <span>{q.options[chosen]}</span>
                            </div>
                          )}

                          <div className="rounded-md border border-emerald-600/35 bg-emerald-50/75 px-3.5 py-2.5 text-emerald-900 dark:border-emerald-400/30 dark:bg-emerald-950/30 dark:text-emerald-200">
                            <span className="font-bold">
                              الإجابة الصحيحة ({OPTION_LETTERS[q.correctIndex]}):{" "}
                            </span>
                            <span>{q.options[q.correctIndex]}</span>
                          </div>
                        </div>

                        <p className="mt-3 text-sm leading-relaxed text-foreground">
                          {q.explanation}
                        </p>

                        <div className="mt-3 border-s-2 border-gold ps-3.5">
                          {q.reference.text && (
                            <p className="font-display text-base leading-relaxed text-foreground">
                              «{q.reference.text}»
                            </p>
                          )}
                          <p className="mt-1 text-xs font-semibold text-muted">
                            — {formatBibleRef(q.reference)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
