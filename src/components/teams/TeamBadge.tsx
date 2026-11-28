import { TeamColor } from "@/types";

export const TEAM_COLORS: Record<
  TeamColor,
  { label: string; bg: string; text: string; border: string; dot: string; ring: string; swatch: string }
> = {
  violet: {
    label: "Violet",
    bg: "bg-purple-50",
    text: "text-purple-700",
    border: "border-purple-200",
    dot: "bg-purple-600",
    ring: "ring-purple-500",
    swatch: "bg-purple-500",
  },
  emerald: {
    label: "Emerald",
    bg: "bg-emerald-50",
    text: "text-emerald-700",
    border: "border-emerald-200",
    dot: "bg-emerald-600",
    ring: "ring-emerald-500",
    swatch: "bg-emerald-500",
  },
  amber: {
    label: "Amber",
    bg: "bg-amber-50",
    text: "text-amber-700",
    border: "border-amber-200",
    dot: "bg-amber-600",
    ring: "ring-amber-500",
    swatch: "bg-amber-500",
  },
  rose: {
    label: "Rose",
    bg: "bg-rose-50",
    text: "text-rose-700",
    border: "border-rose-200",
    dot: "bg-rose-600",
    ring: "ring-rose-500",
    swatch: "bg-rose-500",
  },
  sky: {
    label: "Sky",
    bg: "bg-sky-50",
    text: "text-sky-700",
    border: "border-sky-200",
    dot: "bg-sky-600",
    ring: "ring-sky-500",
    swatch: "bg-sky-500",
  },
  slate: {
    label: "Slate",
    bg: "bg-slate-50",
    text: "text-slate-700",
    border: "border-slate-200",
    dot: "bg-slate-600",
    ring: "ring-slate-500",
    swatch: "bg-slate-500",
  },
};

export function TeamBadge({
  name,
  color,
  size = "md",
  className = "",
}: {
  name: string;
  color?: TeamColor | string | null;
  size?: "sm" | "md";
  className?: string;
}) {
  const safeColor = (color && color in TEAM_COLORS ? color : "violet") as TeamColor;
  const config = TEAM_COLORS[safeColor];

  const sizeClasses =
    size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full border ${config.bg} ${config.text} ${config.border} ${sizeClasses} ${className}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
      <span>{name}</span>
    </span>
  );
}
