import type { Metadata } from "next";
import { ListChecks } from "lucide-react";
import { TheologicalQuiz } from "@/components/quiz/TheologicalQuiz";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "اختبر فهمك",
  description:
    "اختبار لاهوتي تفاعلي من ١٥ سؤالاً أرثوذكسياً حول الظهورات الإلهية في العهد القديم مع الشرح الفوري والشاهد الكتابي لكل سؤال.",
};

export default function QuizPage() {
  return (
    <>
      <PageHeader
        icon={ListChecks}
        eyebrow="مراجعة لاهوتية تفاعلية"
        title="اختبر فهمك"
        description="خمسة عشر سؤالاً أرثوذكسياً متدرج الصعوبة على حلقات الكورس وفصول البحث، مع توضيح عقائدي وشاهد كتابي عقب كل إجابة."
      />
      <TheologicalQuiz />
    </>
  );
}
