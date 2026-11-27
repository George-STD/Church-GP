import type { Metadata } from "next";
import { Milestone } from "lucide-react";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "الخط الزمني التفاعلي",
  description:
    "٣١ محطة زمنية موثّقة تتتبّع مسيرة الظهورات الإلهية من فجر الخليقة وحتى ملء الزمان والتجسد الإلهي.",
};

export default function TimelinePage() {
  return (
    <>
      <PageHeader
        icon={Milestone}
        eyebrow="٣١ محطة عبر التاريخ المقدس"
        title="الخط الزمني للظهورات الإلهية"
        description="تدرّج إعلانات الله عبر أسفار العهد القديم من بدء الخليقة وعصر الآباء والخروج وحتى ملء الزمان وسر التجسد، مع الشواهد الكتابية والدلالة الأرثوذكسية لكل محطة."
      />
      <TimelineExplorer />
    </>
  );
}
