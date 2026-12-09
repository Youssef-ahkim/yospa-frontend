"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/i18n";

interface UserPresenceBadgeProps {
  isOnline?: boolean;
  lastSeenAt?: string | null;
  className?: string;
}

function formatRelativeSeen(
  date: Date,
  nowMs: number,
  locale: "fr" | "en",
  justNowLabel: string
): string {
  const diffSeconds = Math.round((date.getTime() - nowMs) / 1000);
  const absSeconds = Math.abs(diffSeconds);

  if (absSeconds < 60) {
    return justNowLabel;
  }

  const rtf = new Intl.RelativeTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
    numeric: "auto",
    style: "short",
  });

  const absMinutes = Math.floor(absSeconds / 60);
  if (absMinutes < 60) {
    return rtf.format(-absMinutes, "minute");
  }

  const absHours = Math.floor(absMinutes / 60);
  if (absHours < 24) {
    return rtf.format(-absHours, "hour");
  }

  const absDays = Math.floor(absHours / 24);
  if (absDays < 30) {
    return rtf.format(-absDays, "day");
  }

  const absMonths = Math.floor(absDays / 30);
  if (absMonths < 12) {
    return rtf.format(-absMonths, "month");
  }

  const absYears = Math.floor(absDays / 365);
  return rtf.format(-absYears, "year");
}

function formatExactTooltip(date: Date, locale: "fr" | "en"): string {
  try {
    return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  } catch {
    return date.toISOString();
  }
}

export function UserPresenceBadge({
  isOnline = false,
  lastSeenAt = null,
  className = "",
}: UserPresenceBadgeProps) {
  const { locale, t } = useLocale();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  const parsedDate = lastSeenAt ? new Date(lastSeenAt) : null;
  const hasValidDate = parsedDate !== null && !Number.isNaN(parsedDate.getTime());
  const exactTooltip = hasValidDate ? formatExactTooltip(parsedDate, locale) : undefined;

  if (isOnline) {
    return (
      <span
        title={exactTooltip}
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap ${className}`}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>{t("platform.presence.online")}</span>
      </span>
    );
  }

  if (hasValidDate) {
    const daysAgo = (nowMs - parsedDate.getTime()) / (1000 * 60 * 60 * 24);
    const isStale = daysAgo >= 14;
    const relative = formatRelativeSeen(
      parsedDate,
      nowMs,
      locale,
      t("platform.presence.justNow")
    );

    return (
      <span
        title={exactTooltip}
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium border whitespace-nowrap ${
          isStale
            ? "bg-amber-50/70 text-amber-800 border-amber-200/80"
            : "bg-slate-50 text-slate-600 border-slate-200/80"
        } ${className}`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
            isStale ? "bg-amber-500" : "bg-slate-400"
          }`}
        />
        <span>{t("platform.presence.seen", { time: relative })}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-gray-100/80 text-gray-500 border border-gray-200/80 whitespace-nowrap ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
      <span>{t("platform.presence.never")}</span>
    </span>
  );
}
