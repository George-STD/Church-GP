import {
  BookOpen,
  Columns2,
  Home,
  ListChecks,
  Milestone,
  PlayCircle,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  title: "الظهورات الإلهية في العهد القديم",
  titleEn: "Theophanies in the Old Testament",
  description:
    "مشروع تخرج إعداد خدام — دراسة لاهوتية مرئية ومكتوبة لظهورات يهوه في العهد القديم كتمهيد لسر التجسد.",
  church: "كنيسة الأنبا شنودة رئيس المتوحدين",
  location: "المقطم",
  program: "إعداد خدام",
  researchers: ["جورج أسامة", "ماريو روماني"],
} as const;

export interface NavLink {
  href: string;
  label: string;
  icon: LucideIcon;
}

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "الرئيسية", icon: Home },
  { href: "/course", label: "الكورس المرئي", icon: PlayCircle },
  { href: "/timeline", label: "الخط الزمني", icon: Milestone },
  { href: "/comparisons", label: "المقارنات", icon: Columns2 },
  { href: "/research", label: "البحث", icon: BookOpen },
  { href: "/quiz", label: "اختبر فهمك", icon: ListChecks },
];

export function isActivePath(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
