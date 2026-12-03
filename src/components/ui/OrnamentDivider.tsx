import { CopticCross } from "@/components/ui/CopticCross";
import { cn } from "@/lib/utils";

/** Illuminated gold hairline with diamond flourishes and a centered Coptic cross. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3.5 text-gold", className)} role="separator">
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-current/60 to-current" />
      <span className="size-1.5 rotate-45 bg-crimson/80 dark:bg-gold-light" />
      <CopticCross className="size-5 shrink-0 drop-shadow-xs" />
      <span className="size-1.5 rotate-45 bg-crimson/80 dark:bg-gold-light" />
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-current/60 to-current" />
    </div>
  );
}
