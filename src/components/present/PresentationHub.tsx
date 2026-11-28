"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { Check, Copy, Maximize2, Minimize2, QrCode } from "lucide-react";
import { RESEARCH_PDF_DRIVE_URL } from "@/data/videoLinks";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { CopticCross } from "@/components/ui/CopticCross";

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
    hint: "٢٧ حلقة مرئية موزعة على ٦ وحدات",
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
}

const DEMO_CARDS: DemoCardItem[] = [
  {
    href: "/course",
    title: "الكورس المرئي",
    subtitle: "٢٧ حلقة مرئية موزعة على ٦ وحدات مع الملخصات والآيات المحورية",
  },
  {
    href: "/timeline",
    title: "الخط الزمني",
    subtitle: "استعراض مرتّب زمنياً لجميع ظهورات يهوه عبر العهد القديم",
  },
  {
    href: "/comparisons",
    title: "المقارنات اللاهوتية",
    subtitle: "مقارنات دقيقة وإيضاحات عقائدية أرثوذكسية موثّقة",
  },
  {
    href: "/research",
    title: "البحث المكتوب",
    subtitle: "قراءة وبحث فوري داخل ٢٤ فصلاً بحثياً و٧ مراجع موثّقة",
  },
  {
    href: "/quiz",
    title: "اختبر فهمك",
    subtitle: "مسابقة تفاعلية من ١٥ سؤالاً أرثوذكسياً لمشاركة الحضور",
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
      {/* Presenter Toolbar Row */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="eyebrow">وضع العرض التقديمي والمناقشة</p>

        <button
          type="button"
          onClick={handleToggleFullscreen}
          className="btn-secondary cursor-pointer px-3.5 py-1.5 text-xs"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="size-3.5 text-gold-dark dark:text-gold" aria-hidden="true" />
              <span>إنهاء ملء الشاشة</span>
            </>
          ) : (
            <>
              <Maximize2 className="size-3.5 text-gold-dark dark:text-gold" aria-hidden="true" />
              <span>عرض بملء الشاشة</span>
            </>
          )}
        </button>
      </div>

      {/* ─────────────── Ceremonial Church & Project Header ─────────────── */}
      <header className="border-y border-border py-10 text-center">
        <div className="mx-auto max-w-4xl">
          <CopticCross className="mx-auto mb-4 size-8 text-burgundy dark:text-gold" />

          <p className="eyebrow sm:text-sm">بطريركية الأقباط الأرثوذكس</p>
          <p className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl">
            {SITE.church} ب{SITE.location}
          </p>
          <p className="mt-1 text-sm text-muted">مشروع تخرج {SITE.program}</p>

          <h1 className="mt-5 font-display text-4xl leading-tight font-bold text-heading sm:text-5xl lg:text-6xl">
            {SITE.title}
          </h1>
          <p
            className="mt-2 text-sm font-medium tracking-widest text-muted uppercase sm:text-base"
            dir="ltr"
          >
            {SITE.titleEn}
          </p>

          <p className="mt-6 font-display text-2xl font-bold text-heading">
            إعداد: {SITE.researchers.join(" و ")}
          </p>
        </div>
      </header>

      {/* ─────────────── Main Presentation Grid (QR + Demo Hub) ─────────────── */}
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
        {/* Right Column (Start in RTL): Scannable QR Hub */}
        <section
          aria-labelledby="qr-hub-heading"
          className="panel p-6 sm:p-7 lg:col-span-5"
        >
          <div>
            <h2
              id="qr-hub-heading"
              className="font-display text-2xl font-bold text-heading"
            >
              تفاعل الحضور المباشر
            </h2>
            <p className="mt-1 text-xs text-muted">
              امسح الرمز بكاميرا الهاتف لفتح القسم فوراً
            </p>
          </div>

          {/* Quick QR Target Segmented Switcher */}
          <div
            className="mt-5 inline-flex w-full overflow-hidden rounded-md border border-border"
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
                    "flex-1 cursor-pointer border-s border-border px-2.5 py-2 text-xs font-semibold transition-colors first:border-s-0 sm:text-sm",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-surface text-muted hover:text-heading",
                  )}
                >
                  {target.label}
                </button>
              );
            })}
          </div>

          {/* High-Contrast White Framed QR Card (Scans reliably in Light & Dark Modes) */}
          <div className="mt-6 flex flex-col items-center">
            <div className="rounded-lg border border-border bg-white p-5 text-ink">
              {baseUrl ? (
                <QRCodeSVG
                  value={targetUrl}
                  size={232}
                  level="M"
                  marginSize={2}
                  bgColor="#ffffff"
                  fgColor="#121318"
                  title={`رمز QR لصفحة ${activeTarget.label}`}
                />
              ) : (
                <div
                  className="flex size-[232px] items-center justify-center rounded-md bg-parchment/70 text-ink/50"
                  aria-label="جاري تجهيز رمز QR"
                >
                  <QrCode className="size-16 opacity-40" />
                </div>
              )}

              <p className="mt-3 border-t border-border pt-2.5 text-center font-display text-base font-bold text-burgundy">
                {activeTarget.label}
              </p>
            </div>

            <p className="mt-4 text-center text-sm text-muted">
              {activeTarget.hint}
            </p>
          </div>

          {/* URL Display + Copy Button */}
          <div className="mt-5 space-y-3">
            <div
              className="truncate rounded-md border border-border bg-background px-3.5 py-2.5 text-center font-mono text-xs text-foreground sm:text-sm"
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
                  "flex-1 cursor-pointer",
                  copiedLabel
                    ? "btn-primary bg-emerald-600 text-white hover:bg-emerald-700"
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

              <Link href={activeTarget.path} className="btn-secondary">
                فتح
              </Link>
            </div>
          </div>
        </section>

        {/* Left Column (End in RTL): One-Click Demo Launch Board */}
        <section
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
            {DEMO_CARDS.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="panel flex flex-col justify-between p-5 transition-colors hover:border-foreground/30"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-heading">
                      {card.title}
                    </h3>
                    <span className="shrink-0 text-sm text-muted" aria-hidden="true">
                      ←
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}

            {/* Research PDF Card (wired to RESEARCH_PDF_DRIVE_URL) */}
            {pdfUrl ? (
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="panel flex flex-col justify-between p-5 transition-colors hover:border-foreground/30"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-2xl font-bold text-heading">
                      نسخة البحث PDF
                    </h3>
                    <span className="shrink-0 text-sm text-muted" aria-hidden="true">
                      ←
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    تحميل أو استعراض النسخة المنسّقة الكاملة من بحث التخرج عبر
                    Google Drive
                  </p>
                </div>
              </a>
            ) : (
              <div className="flex flex-col justify-between rounded-lg border border-dashed border-border bg-surface p-5">
                <div>
                  <h3 className="font-display text-2xl font-bold text-heading">
                    نسخة البحث PDF
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    سيُفعَّل رابط التحميل المباشر فور إضافة رابط ملف Google Drive
                    في إعدادات المشروع.
                  </p>
                </div>

                <div className="mt-4">
                  <Link href="/research" className="text-link text-xs">
                    تصفح البحث الإلكتروني الكامل الآن
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* ─────────────── Copied Toast Notification ─────────────── */}
      {copiedLabel && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2.5 rounded-md border border-border bg-ink px-5 py-3 text-sm font-semibold text-parchment shadow-lg dark:bg-night-elevated"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500 text-night">
            <Check className="size-3.5" aria-hidden="true" />
          </span>
          <span>تم نسخ رابط «{copiedLabel}» بنجاح</span>
        </div>
      )}
    </div>
  );
}
