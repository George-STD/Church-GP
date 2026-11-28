import { CopticCross } from "@/components/ui/CopticCross";
import { cn } from "@/lib/utils";

/** Solid hairline with a centered cross — editorial section separator. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-gold", className)} role="separator">
      <span className="h-px flex-1 bg-current opacity-40" />
      <CopticCross className="size-4" />
      <span className="h-px flex-1 bg-current opacity-40" />
    </div>
  );
}
