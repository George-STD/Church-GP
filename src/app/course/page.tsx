import { Suspense } from "react";
import type { Metadata } from "next";
import { PlayCircle } from "lucide-react";
import { CourseCatalog } from "@/components/course/CourseCatalog";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "الكورس المرئي",
  description:
    "٢٥ حلقة مرئية مقسمة على ٦ وحدات متدرجة لدراسة الظهورات الإلهية في العهد القديم بعمق كتابي وآبائي أرثوذكسي.",
};

function CourseCatalogFallback() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 pb-16 sm:px-6 lg:px-8">
      <div className="h-36 animate-pulse rounded-3xl border border-border bg-surface/70" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-72 animate-pulse rounded-3xl border border-border bg-surface/70"
          />
        ))}
      </div>
    </div>
  );
}

export default function CoursePage() {
  return (
    <>
      <PageHeader
        icon={PlayCircle}
        eyebrow="٢٥ حلقة مرئية في ٦ وحدات"
        title="الكورس المرئي"
        description="تتبّع ظهورات الابن الكلمة عبر أسفار العهد القديم في رحلة مرئية وموثّقة، مع ملخصات لاهوتية وشواهد كتابية وتتبّع لتقدّمك في المشاهدة."
      />
      <Suspense fallback={<CourseCatalogFallback />}>
        <CourseCatalog />
      </Suspense>
    </>
  );
}
