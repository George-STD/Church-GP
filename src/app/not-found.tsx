import Link from "next/link";
import { CopticCross } from "@/components/ui/CopticCross";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CopticCross className="size-12 text-burgundy dark:text-gold" />
      <h1 className="text-4xl font-bold">الصفحة غير موجودة</h1>
      <p className="text-muted">ربما تم نقل هذه الصفحة أو أن الرابط غير صحيح.</p>
      <Link href="/" className="btn-primary">
        العودة للرئيسية
      </Link>
    </section>
  );
}
