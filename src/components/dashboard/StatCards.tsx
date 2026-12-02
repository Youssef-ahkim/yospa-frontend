"use client";

import { Calendar, CheckCircle2, Clock, Users, Coins } from "lucide-react";
import { DashboardStats } from "@/hooks/useDashboardData";
import { usePermissions } from "@/lib/permissions";
import { useLocale } from "@/i18n";

interface StatCardsProps {
  isLoading: boolean;
  data: DashboardStats | null;
  canSeeRevenue?: boolean;
}

export function StatCards({
  isLoading,
  data,
  canSeeRevenue: propCanSeeRevenue,
}: StatCardsProps) {
  const { canSeeRevenue: hookCanSeeRevenue } = usePermissions();
  const { t } = useLocale();
  const canSeeRevenue = propCanSeeRevenue ?? hookCanSeeRevenue;

  // Revenue card is strictly hidden for staff (where role cannot see revenue or revenue is null)
  const showRevenueCard = canSeeRevenue && (isLoading || (data && data.revenue !== null));

  if (isLoading) {
    const skeletonCount = canSeeRevenue ? 5 : 4;
    return (
      <div
        className={`grid grid-cols-2 ${
          canSeeRevenue ? "md:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-4"
        } gap-3 sm:gap-4`}
      >
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <div
            key={i}
            className={`bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-2.5 sm:gap-4 animate-pulse ${
              i === 4 && canSeeRevenue ? "col-span-2 lg:col-span-1" : ""
            }`}
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gray-200 flex-shrink-0" />
            <div className="min-w-0 flex-1 space-y-2">
              <div className="h-3 w-20 bg-gray-200 rounded" />
              <div className="h-6 w-16 bg-gray-200 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-2 ${
        showRevenueCard ? "md:grid-cols-3 lg:grid-cols-5" : "lg:grid-cols-4"
      } gap-3 sm:gap-4`}
    >
      {/* Card 1: Today's Bookings */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-2.5 sm:gap-4 card-shadow-hover min-w-0">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#33283D] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
          <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-medium text-[#7A6F86] truncate">
            {t("dashboard.todayAppointments")}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg sm:text-2xl font-bold text-[#33283D] tabular-nums truncate">
              {data?.todayAppointmentsCount ?? 0}
            </span>
          </div>
        </div>
      </div>

      {/* Card 2: Completed Bookings */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-2.5 sm:gap-4 card-shadow-hover min-w-0">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center flex-shrink-0">
          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#7455A4]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-medium text-[#7A6F86] truncate">
            {t("dashboard.completedBookings")}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg sm:text-2xl font-bold text-[#33283D] tabular-nums truncate">
              {data?.completedCount ?? 0}
            </span>
          </div>
        </div>
      </div>

      {/* Card 3: Pending confirmation */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-2.5 sm:gap-4 card-shadow-hover min-w-0">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FAF8FC] border border-[#C9B8E2] text-[#9275BC] flex items-center justify-center flex-shrink-0">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#9275BC]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-medium text-[#7A6F86] truncate">
            {t("dashboard.pendingConfirmation")}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg sm:text-2xl font-bold text-[#33283D] tabular-nums truncate">
              {data?.pendingCount ?? 0}
            </span>
          </div>
        </div>
      </div>

      {/* Card 4: Total Clients */}
      <div className="bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-2.5 sm:gap-4 card-shadow-hover min-w-0">
        <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center flex-shrink-0">
          <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#7455A4]" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] sm:text-xs font-medium text-[#7A6F86] truncate">
            {t("dashboard.totalSpaClients")}
          </p>
          <div className="flex items-baseline gap-2 mt-0.5">
            <span className="text-lg sm:text-2xl font-bold text-[#33283D] tabular-nums truncate">
              {data?.totalClientsCount ?? 0}
            </span>
          </div>
        </div>
      </div>

      {/* Card 5: Revenue (this month) - strictly hidden for staff */}
      {showRevenueCard && (
        <div className="col-span-2 lg:col-span-1 bg-white rounded-2xl p-3.5 sm:p-5 border border-[#EAE4F2] shadow-xs flex items-center gap-3 sm:gap-4 card-shadow-hover min-w-0">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center flex-shrink-0">
            <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-[#7455A4]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] sm:text-xs font-medium text-[#7A6F86] truncate" title={t("dashboard.thisMonthRevenue")}>
              {t("dashboard.thisMonthRevenue")}
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5 min-w-0">
              <span className="text-lg sm:text-2xl font-bold text-[#33283D] tabular-nums truncate">
                {data?.revenue !== null && data?.revenue !== undefined
                  ? new Intl.NumberFormat("fr-MA", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(data.revenue)
                  : "—"}
              </span>
              {data?.revenue !== null && data?.revenue !== undefined && (
                <span className="text-[11px] sm:text-xs font-semibold text-[#7A6F86] tracking-wider uppercase flex-shrink-0">
                  MAD
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
