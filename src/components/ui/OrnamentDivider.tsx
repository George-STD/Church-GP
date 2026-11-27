import { CopticCross } from "@/components/ui/CopticCross";
import { cn } from "@/lib/utils";

/** Gold hairline with a centered cross — editorial section separator. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-gold", className)} role="separator">
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-current to-current" />
      <span className="size-1.5 rotate-45 bg-current" />
      <CopticCross className="size-5" />
      <span className="size-1.5 rotate-45 bg-current" />
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-current to-current" />
    </div>
  );
}
