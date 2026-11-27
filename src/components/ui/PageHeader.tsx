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
    <header className="mx-auto max-w-3xl px-4 pt-14 pb-10 text-center sm:pt-20">
      <Reveal className="space-y-4">
        {Icon && (
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary text-gold shadow-md ring-1 ring-gold/40">
            <Icon className="size-7" />
          </span>
        )}
        {eyebrow && <p className="text-sm font-bold tracking-wide text-gold-dark dark:text-gold">{eyebrow}</p>}
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        {description && <p className="text-lg leading-relaxed text-muted">{description}</p>}
        <OrnamentDivider className="mx-auto max-w-xs pt-2" />
      </Reveal>
    </header>
  );
}
