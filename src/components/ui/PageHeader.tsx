import type { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  /** @deprecated not rendered */
  icon?: LucideIcon;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 sm:pt-16 lg:px-8">
      <div className="max-w-3xl space-y-3 border-b border-border pb-8">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        {description && <p className="text-lg leading-relaxed text-muted">{description}</p>}
      </div>
    </header>
  );
}
