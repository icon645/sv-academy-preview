import type { LucideIcon } from "lucide-react";
import {
  Bitcoin,
  BriefcaseBusiness,
  CandlestickChart,
  Globe2,
  Layers,
  LineChart,
  MessagesSquare,
  Monitor,
  Search,
  ShieldCheck,
  Wheat,
  Wrench,
  BookOpen,
  Target,
  Users,
  Brain,
  Compass,
  GraduationCap,
  Scale,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  CandlestickChart,
  LineChart,
  Layers,
  ShieldCheck,
  Wheat,
  Globe2,
  Bitcoin,
  Search,
  Monitor,
  BriefcaseBusiness,
  MessagesSquare,
  Wrench,
  BookOpen,
  Target,
  Users,
  Brain,
  Compass,
  GraduationCap,
  Scale,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = iconMap[name] ?? BookOpen;
  return <Component className={className} aria-hidden="true" />;
}