import Link from "next/link";
import { CopticCross } from "@/components/ui/CopticCross";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center gap-5 px-4 py-28 text-center">
      <CopticCross className="size-14 text-gold" />
      <h1 className="text-4xl font-bold">الصفحة غير موجودة</h1>
      <p className="text-muted">ربما تم نقل هذه الصفحة أو أن الرابط غير صحيح.</p>
      <Link href="/" className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground ring-1 ring-gold/40">
        العودة للرئيسية
      </Link>
    </section>
  );
}
