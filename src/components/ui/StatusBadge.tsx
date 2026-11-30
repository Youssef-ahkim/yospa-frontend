"use client";

import { RESERVATION_STATUSES, ReservationStatus } from "@/types";
import { useLocale } from "@/i18n";

interface StatusBadgeProps {
  status: ReservationStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { t } = useLocale();
  const config = RESERVATION_STATUSES[status] ?? {
    label: status,
    badgeClass: "bg-gray-100 text-gray-700 border-gray-200",
    dotClass: "bg-gray-400",
  };

  const label = t(`reservations.status.${status}`);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${config.badgeClass} ${className || ""}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotClass}`} />
      {label}
    </span>
  );
}
