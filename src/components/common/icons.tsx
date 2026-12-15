import { Car, Cog, Cpu, Factory, Flame, RotateCw, Ruler, ScanLine, Sparkles, Target, Wrench, Zap, type LucideIcon } from "lucide-react";
import type { CapabilityIcon } from "@/data/capabilities";
import type { IndustryIcon } from "@/data/industries";

export const capabilityIcons: Record<CapabilityIcon, LucideIcon> = {
  target: Target,
  cpu: Cpu,
  rotate: RotateCw,
  flame: Flame,
  sparkles: Sparkles,
  scan: ScanLine,
};

export const industryIcons: Record<IndustryIcon, LucideIcon> = {
  car: Car,
  cog: Cog,
  factory: Factory,
  ruler: Ruler,
  zap: Zap,
  wrench: Wrench,
};
