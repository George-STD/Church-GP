import type { Metadata } from "next";
import { PresentationHub } from "@/components/present/PresentationHub";

export const metadata: Metadata = {
  title: "وضع العرض التقديمي",
  description:
    "لوحة العرض التقديمي المباشر ورمز الاستجابة السريعة (QR) لمناقشة مشروع تخرج إعداد خدام — الظهورات الإلهية في العهد القديم.",
};

export default function PresentPage() {
  return <PresentationHub />;
}
