import type { LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { OrnamentDivider } from "@/components/ui/OrnamentDivider";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  icon?: LucideIcon;
}

export function PageHeader({ eyebrow, title, description, icon: Icon }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden px-4 pt-12 pb-10 text-center sm:pt-18 sm:pb-12">
      {/* Soft sanctuary radial halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(198_146_54/0.14),transparent_62%)] dark:bg-[radial-gradient(ellipse_at_top,rgb(37_79_140/0.25),transparent_65%)]"
      />
      <div className="relative mx-auto max-w-3xl">
        <Reveal className="space-y-4">
          {Icon && (
            <span className="mx-auto flex size-15 items-center justify-center rounded-2xl bg-gradient-to-br from-lapis to-lapis-dark text-gold-light shadow-lg ring-1 ring-gold/50 dark:from-primary dark:to-lapis-dark">
              <Icon className="size-7" aria-hidden="true" />
            </span>
          )}
          {eyebrow && (
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-surface/85 px-4 py-1 text-xs font-bold tracking-wide text-gold-dark shadow-2xs sm:text-sm dark:text-gold-light">
              {eyebrow}
            </p>
          )}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
          {description && (
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}
          <OrnamentDivider className="mx-auto max-w-xs pt-2" />
        </Reveal>
      </div>
    </header>
  );
}
