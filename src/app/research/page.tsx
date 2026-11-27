import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { ResearchReader } from "@/components/research/ResearchReader";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "البحث المكتوب",
  description:
    "النص الكامل للبحث اللاهوتي «الظهورات الإلهية في العهد القديم» في ٢٤ فصلاً مع فهرس تفاعلي وبحث عربي فوري والمراجع الموثقة.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        icon={BookOpen}
        eyebrow="٢٤ فصلاً بحثياً • ٧ مراجع موثقة"
        title="قارئ البحث الكامل"
        description="النص الكامل لدراسة «الظهورات الإلهية في العهد القديم» مع فهرس تفاعلي وبحث فوري متجاوز للتشكيل عبر الفصول والآيات وأقوال الآباء."
      />
      <ResearchReader />
    </>
  );
}
