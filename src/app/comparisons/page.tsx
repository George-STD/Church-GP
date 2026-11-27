import type { Metadata } from "next";
import { Columns2 } from "lucide-react";
import { ComparisonsLab } from "@/components/comparisons/ComparisonsLab";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "المقارنات والإيضاحات العقائدية",
  description:
    "المعمل اللاهوتي لمقارنة الظهورات الإلهية والتجسد وملاك الرب، مع إيضاحات أرثوذكسية موثّقة حول رئيس الملائكة ميخائيل وملكي صادق.",
};

export default function ComparisonsPage() {
  return (
    <>
      <PageHeader
        icon={Columns2}
        eyebrow="المعمل اللاهوتي الأرثوذكسي"
        title="المقارنات والإيضاحات العقائدية"
        description="جداول مقارنة دقيقة تكشف الفروق الجوهرية بين الظهور والتجسد، وسيناء وحوريب، وملاك الرب والملاك المخلوق، مشفوعة بإيضاحات أرثوذكسية موثّقة."
      />
      <ComparisonsLab />
    </>
  );
}
