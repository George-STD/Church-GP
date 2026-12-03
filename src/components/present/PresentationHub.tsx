"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowUpLeft,
  BookOpen,
  Check,
  Columns2,
  Copy,
  ExternalLink,
  FileText,
  ListChecks,
  Maximize2,
  Milestone,
  Minimize2,
  PlayCircle,
  Presentation,
  QrCode,
  type LucideIcon,
} from "lucide-react";
import { RESEARCH_PDF_DRIVE_URL } from "@/data/videoLinks";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CopticCross } from "@/components/ui/CopticCross";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";

interface QrTarget {
  id: string;
  label: string;
  path: string;
  hint: string;
}

const QR_TARGETS: readonly [QrTarget, QrTarget, QrTarget, QrTarget] = [
  {
    id: "home",
    label: "الصفحة الرئيسية",
    path: "/",
    hint: "المدخل العام للمشروع والتعريف بالدراسة",
  },
  {
    id: "course",
    label: "الكورس المرئي",
    path: "/course",
    hint: "٢٥ حلقة مرئية موزعة على ٦ وحدات مع مراجع كل حلقة",
  },
  {
    id: "timeline",
    label: "الخط الزمني",
    path: "/timeline",
    hint: "تسلسل الظهورات عبر العهد القديم حتى التجسد",
  },
  {
    id: "quiz",
    label: "اختبر فهمك",
    path: "/quiz",
    hint: "اختبار تفاعلي من ١٥ سؤالاً لمشاركة الحضور",
  },
];

interface DemoCardItem {
  href: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: LucideIcon;
  accent?: boolean;
}

const DEMO_CARDS: DemoCardItem[] = [
  {
    href: "/course",
    title: "الكورس المرئي",
    subtitle: "عرض الحلقات المرئية والملخصات والآيات المحورية ومراجع كل حلقة",
    badge: "٢٥ حلقة • ٦ وحدات",
    icon: PlayCircle,
    accent: true,
  },
  {
    href: "/timeline",
    title: "الخط الزمني",
    subtitle: "استعراض بانورامي مرتّب زمنياً لجميع ظهورات يهوه في العهد القديم",
    badge: "٣١ محطة كتابية",
    icon: Milestone,
  },
  {
    href: "/comparisons",
    title: "المقارنات اللاهوتية",
    subtitle: "مقارنات دقيقة وإيضاحات عقائدية أرثوذكسية لأبرز الإشكاليات",
    badge: "جداول وإيضاحات",
    icon: Columns2,
  },
  {
    href: "/research",
    title: "البحث المكتوب",
    subtitle: "قراءة وبحث فوري داخل النص الكامل الموثّق بالكتاب وأقوال الآباء",
    badge: "٢٤ فصلاً بحثياً",
    icon: BookOpen,
  },
  {
    href: "/quiz",
    title: "اختبر فهمك",
    subtitle: "مسابقة تفاعلية مباشرة مع الحضور واللجنة مع التفسير الفوري",
    badge: "١٥ سؤالاً أرثوذكسياً",
    icon: ListChecks,
  },
];

const ENV_SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

function subscribeNoop() {
  return () => {};
}

function getClientOrigin(): string {
  if (typeof window === "undefined") return "";
  return window.location.origin.replace(/\/+$/, "");
}

function getServerOrigin(): string {
  return "";
}

export function PresentationHub() {
  const [activeTargetId, setActiveTargetId] = useState<string>(QR_TARGETS[0].id);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  const clientOrigin = useSyncExternalStore(
    subscribeNoop,
    getClientOrigin,
    getServerOrigin,
  );

  const activeTarget =
    QR_TARGETS.find((t) => t.id === activeTargetId) ?? QR_TARGETS[0];

  const baseUrl = ENV_SITE_URL || clientOrigin;
  const targetUrl = baseUrl
    ? activeTarget.path === "/"
      ? `${baseUrl}/`
      : `${baseUrl}${activeTarget.path}`
    : activeTarget.path;

  const pdfUrl = RESEARCH_PDF_DRIVE_URL.trim();

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleToggleFullscreen = async () => {
    if (typeof document === "undefined") return;
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial on unsupported devices.
    }
  };

  const handleCopyUrl = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(targetUrl);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = targetUrl;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      setCopiedLabel(activeTarget.label);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLabel(null);
      }, 2500);
    } catch {
      // Gracefully ignore clipboard errors.
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* ─────────────── Ceremonial Church & Project Header ─────────────── */}
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-gold/45 bg-surface/95 px-5 py-8 shadow-md backdrop-blur-xs sm:px-10 sm:py-11"
      >
        {/* Top illuminated bar & inner double gold frame */}
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l from-lapis via-gold to-crimson" />
        <div className="pointer-events-none absolute inset-3 rounded-2xl border border-gold/25" />

        {/* Subtle radial sanctuary radiance */}
        <div
          className="pointer-events-none absolute inset-0 sanctuary-pattern opacity-45"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgb(198_146_54/0.14),transparent_62%)]"
          aria-hidden="true"
        />

        {/* Presenter Toolbar Row */}
        <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/12 px-3.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
            <Presentation className="size-3.5 text-gold" aria-hidden="true" />
            <span>وضع العرض التقديمي والمناقشة</span>
          </span>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-background/85 px-3.5 py-1.5 text-xs font-semibold text-muted transition hover:border-gold hover:text-heading"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="size-3.5 text-gold" aria-hidden="true" />
                <span>إنهاء ملء الشاشة</span>
              </>
            ) : (
              <>
                <Maximize2 className="size-3.5 text-gold" aria-hidden="true" />
                <span>عرض بملء الشاشة</span>
              </>
            )}
          </button>
        </div>

        {/* Centered Ecclesiastical Framing */}
        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-lapis to-lapis-dark text-gold shadow-md ring-2 ring-gold/50">
            <CopticCross className="size-8" />
          </div>

          <p className="text-sm font-bold tracking-wide text-gold-dark sm:text-base dark:text-gold">
            بطريركية الأقباط الأرثوذكس
          </p>
          <p className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl">
            {SITE.church} ب{SITE.location}
          </p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-crimson/10 px-4 py-1 text-xs font-bold text-crimson ring-1 ring-crimson/25 sm:text-sm dark:bg-gold/12 dark:text-gold-light dark:ring-gold/30">
            <span>مشروع تخرج {SITE.program}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl leading-tight font-bold text-heading sm:text-5xl lg:text-6xl">
            {SITE.title}
          </h1>
          <p
            className="mt-2 text-sm font-medium tracking-widest text-muted uppercase sm:text-base"
            dir="ltr"
          >
            {SITE.titleEn}
          </p>

          <OrnamentDivider className="mx-auto my-6 max-w-md" />

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-base sm:text-lg">
            <span className="text-muted">إعداد الخادمين:</span>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {SITE.researchers.map((name, i) => (
                <span key={name} className="inline-flex items-center gap-2.5">
                  <span className="rounded-xl border border-gold/40 bg-background/90 px-4 py-1 font-display text-lg font-bold text-heading shadow-2xs sm:text-xl">
                    {name}
                  </span>
                  {i < SITE.researchers.length - 1 && (
                    <span className="font-display text-gold" aria-hidden="true">
                      و
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.header>

      {/* ─────────────── Main Presentation Grid (QR + Demo Hub) ─────────────── */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Right Column (Start in RTL): Scannable QR Hub */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          aria-labelledby="qr-hub-heading"
          className="relative overflow-hidden rounded-3xl border border-gold/35 bg-surface/95 p-6 shadow-sm backdrop-blur-xs sm:p-7 lg:col-span-5"
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-gold via-lapis to-crimson" />

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-lapis to-lapis-dark text-gold shadow-xs ring-1 ring-gold/45">
                <QrCode className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="qr-hub-heading"
                  className="font-display text-2xl font-bold text-heading"
                >
                  تفاعل الحضور المباشر
                </h2>
                <p className="text-xs text-muted">
                  امسح الرمز بكاميرا الهاتف لفتح القسم فوراً
                </p>
              </div>
            </div>
          </div>

          {/* Quick QR Target Switcher Pills */}
          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="اختيار صفحة رمز الاستجابة السريعة"
          >
            {QR_TARGETS.map((target) => {
              const isActive = target.id === activeTarget.id;
              return (
                <button
                  key={target.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTargetId(target.id)}
                  className={cn(
                    "cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-sm",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-sm ring-1 ring-gold/60"
                      : "border border-border bg-background/80 text-muted hover:border-gold hover:text-heading",
                  )}
                >
                  {target.label}
                </button>
              );
            })}
          </div>

          {/* High-Contrast White Framed QR Card (Scans reliably in Light & Dark Modes) */}
          <div className="mt-6 flex flex-col items-center">
            <div className="rounded-3xl bg-white p-5 text-ink shadow-lg ring-2 ring-gold/65 sm:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTarget.id}
                  initial={{ opacity: 0.4, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col items-center"
                >
                  {baseUrl ? (
                    <QRCodeSVG
                      value={targetUrl}
                      size={232}
                      level="M"
                      marginSize={2}
                      bgColor="#ffffff"
                      fgColor="#0f2342"
                      title={`رمز QR لصفحة ${activeTarget.label}`}
                    />
                  ) : (
                    <div
                      className="flex size-[232px] items-center justify-center rounded-xl bg-parchment/70 text-ink/50"
                      aria-label="جاري تجهيز رمز QR"
                    >
                      <QrCode className="size-16 opacity-40" />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-3.5 flex items-center justify-center gap-2 border-t border-gold/30 pt-3 text-center">
                <CopticCross className="size-4 text-lapis" />
                <span className="font-display text-base font-bold text-lapis">
                  {activeTarget.label}
                </span>
              </div>
            </div>

            <p className="mt-4 text-center text-sm text-muted">
              {activeTarget.hint}
            </p>
          </div>

          {/* URL Display + Copy Button */}
          <div className="mt-5 space-y-3">
            <div
              className="truncate rounded-xl border border-border bg-background/90 px-3.5 py-2.5 text-center font-mono text-xs text-foreground sm:text-sm"
              dir="ltr"
              title={targetUrl}
            >
              {targetUrl}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className={cn(
                  "inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold shadow-sm transition-all",
                  copiedLabel
                    ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-night"
                    : "btn-primary",
                )}
              >
                {copiedLabel ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span>تم النسخ!</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    <span>نسخ الرابط</span>
                  </>
                )}
              </button>

              <Link
                href={activeTarget.path}
                className="btn-secondary px-4 py-3 text-sm"
              >
                <span>فتح</span>
                <ArrowUpLeft className="size-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Left Column (End in RTL): One-Click Demo Launch Board */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          aria-labelledby="demo-board-heading"
          className="space-y-5 lg:col-span-7"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow">التنقل الفوري أثناء العرض</p>
              <h2
                id="demo-board-heading"
                className="font-display text-3xl font-bold text-heading"
              >
                لوحة العرض السريع
              </h2>
            </div>
            <p className="text-sm text-muted">
              اضغط على أي بطاقة للانتقال المباشر خلال المناقشة
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {DEMO_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.href}
                  href={card.href}
                  className={cn(
                    "group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md",
                    card.accent
                      ? "border-gold/45 bg-gradient-to-bl from-lapis/[0.07] via-surface to-surface dark:from-lapis/[0.22] dark:via-surface dark:to-surface"
                      : "border-border bg-surface/95",
                  )}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark text-gold shadow-xs ring-1 ring-gold/40 transition-transform duration-200 group-hover:scale-105">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-2.5 py-1 text-xs font-bold text-gold-dark dark:text-gold-light">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-heading transition-colors group-hover:text-lapis-light dark:group-hover:text-gold-light">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3 text-xs font-bold text-gold-dark dark:text-gold">
                    <span>انتقال مباشر</span>
                    <ArrowUpLeft
                      className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}

            {/* Research PDF Card (wired to RESEARCH_PDF_DRIVE_URL) */}
            {pdfUrl ? (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/50 bg-gradient-to-bl from-gold/14 via-surface to-surface p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-gold hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gold/20 text-gold-dark ring-1 ring-gold/45 transition-transform duration-200 group-hover:scale-105 dark:text-gold-light">
                      <FileText className="size-6" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-crimson px-2.5 py-1 text-xs font-bold text-parchment">
                      PDF جاهز
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-heading">
                    نسخة البحث PDF
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    تحميل أو استعراض النسخة المنسّقة الكاملة من بحث التخرج عبر
                    Google Drive
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-gold/25 pt-3 text-xs font-bold text-gold-dark dark:text-gold">
                  <span>فتح نسخة PDF</span>
                  <ExternalLink
                    className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ) : (
              <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-dashed border-gold/45 bg-surface/85 p-5">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-gold/12 text-gold-dark ring-1 ring-gold/30 dark:text-gold">
                      <FileText className="size-6" aria-hidden="true" />
                    </span>
                    <span className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-1 text-xs font-semibold text-muted">
                      قيد الإدراج
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-heading">
                    نسخة البحث PDF
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    سيُفعَّل رابط التحميل المباشر فور إضافة رابط ملف Google Drive
                    في إعدادات المشروع.
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3">
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark transition hover:text-heading dark:text-gold dark:hover:text-gold-light"
                  >
                    <span>تصفح البحث الإلكتروني الكامل الآن</span>
                    <ArrowUpLeft className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </motion.section>
      </div>

      {/* ─────────────── Copied Toast Notification ─────────────── */}
      <AnimatePresence>
        {copiedLabel && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-gold/50 bg-lapis-dark px-5 py-3 text-sm font-bold text-parchment shadow-xl dark:bg-night-elevated"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-emerald-500 text-night">
              <Check className="size-4" aria-hidden="true" />
            </span>
            <span>تم نسخ رابط «{copiedLabel}» بنجاح</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
