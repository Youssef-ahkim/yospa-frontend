"use client";

import Link from "next/link";
import { Reservation, ReservationStatus, ALLOWED_STATUS_TRANSITIONS } from "@/types";
import { usePermissions } from "@/lib/permissions";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Spinner } from "@/components/ui/Spinner";
import { parseNaiveDateTime } from "@/lib/dates";
import { useLocale } from "@/i18n";
import {
  Calendar,
  Clock,
  User,
  Tag,
  Plus,
  RotateCcw,
  CheckCircle2,
  CheckCheck,
  XCircle,
  Edit3,
  Trash2,
  Package,
} from "lucide-react";

interface ReservationsTableProps {
  displayedReservations: Reservation[];
  totalReservationsCount: number;
  updatingId: number | null;
  onStatusChange: (reservation: Reservation, newStatus: ReservationStatus) => Promise<void>;
  onEditClick: (reservation: Reservation) => void;
  onDeleteClick: (reservation: Reservation) => void;
  onCreateClick: () => void;
  onClearFilters: () => void;
}

export function ReservationsTable({
  displayedReservations,
  totalReservationsCount,
  updatingId,
  onStatusChange,
  onEditClick,
  onDeleteClick,
  onCreateClick,
  onClearFilters,
}: ReservationsTableProps) {
  const { canDelete } = usePermissions();
  const { t, formatCurrency } = useLocale();
  if (displayedReservations.length === 0) {
    return (
      <div className="text-center py-16 bg-white border border-[#EAE4F2] rounded-2xl space-y-3 shadow-xs">
        <Calendar className="w-10 h-10 text-[#C9B8E2] mx-auto" />
        <h3 className="text-sm font-semibold text-[#33283D]">
          {totalReservationsCount === 0 ? t("reservations.emptyList") : t("reservations.noReservationsFound")}
        </h3>
        <p className="text-xs text-[#7A6F86] max-w-sm mx-auto">
          {totalReservationsCount === 0
            ? t("reservations.addFirstReservation")
            : t("common.tryAdjustingSearch")}
        </p>
        <div className="pt-2">
          {totalReservationsCount === 0 ? (
            <button
              onClick={onCreateClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {t("reservations.newReservation")}
            </button>
          ) : (
            <button
              onClick={onClearFilters}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8F0] rounded-xl transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {t("reservations.clearFilters")}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#EAE4F2] rounded-2xl overflow-hidden shadow-xs">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <table className="w-full divide-y divide-[#EAE4F2] text-left text-xs">
          <thead className="bg-[#FAF8FC]">
            <tr>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("reservations.client")}
              </th>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("reservations.service")}
              </th>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("reservations.therapist")}
              </th>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("common.status")}
              </th>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("common.date")} &amp; {t("common.time")}
              </th>
              <th className="px-3 py-3 text-left text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("dashboard.price")}
              </th>
              <th className="px-3 py-3 text-right text-xs font-semibold text-[#7A6F86] uppercase tracking-wider">
                {t("common.actions")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#FAF8FC] bg-white">
            {displayedReservations.map((res) => {
              const clientName = res.client?.full_name || "Unknown Client";
              const serviceName = res.service?.name || "General Service";
              const formattedPrice = res.total_price ?? 0;
              const allowedNextStatuses = ALLOWED_STATUS_TRANSITIONS[res.status] || [];
              const isRowUpdating = updatingId === res.id;
              const formattedDate = res.start_time
                ? parseNaiveDateTime(res.start_time).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  })
                : "Date N/A";

              return (
                <tr key={res.id} className="hover:bg-[#FAF8FC] transition-colors">
                  {/* Client Column */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-[#F0EAF7] flex items-center justify-center flex-shrink-0">
                        <User className="w-3.5 h-3.5 text-[#7455A4]" />
                      </div>
                      <div className="max-w-[140px] truncate">
                        {res.client?.id ? (
                          <Link
                            href={`/dashboard/clients/${res.client.id}`}
                            className="text-xs font-semibold text-[#33283D] hover:text-[#7455A4] transition-colors truncate block"
                            title={clientName}
                          >
                            {clientName}
                          </Link>
                        ) : (
                          <div className="text-xs font-semibold text-[#33283D] truncate" title={clientName}>{clientName}</div>
                        )}
                        <div className="text-[11px] text-[#7A6F86] truncate">
                          {res.client?.phone || res.client?.email || "No contact info"}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Service Column */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#33283D] max-w-[170px] truncate" title={serviceName}>
                      <Tag className="w-3.5 h-3.5 text-[#9275BC] flex-shrink-0" />
                      <span className="truncate">{serviceName}</span>
                    </div>
                    {res.service?.duration_minutes && (
                      <span className="text-[11px] text-[#7A6F86] block">
                        {res.service.duration_minutes} min duration
                      </span>
                    )}
                    {res.products && res.products.length > 0 && (
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50 mt-1">
                        <Package className="w-2.5 h-2.5" />
                        {res.products.reduce((acc, p) => acc + (p.pivot?.quantity ?? 1), 0)} products
                      </span>
                    )}
                  </td>

                  {/* Therapist Column */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    {res.therapist ? (
                      <div className="flex items-center gap-1.5 text-xs font-medium text-[#33283D] max-w-[110px] truncate" title={res.therapist.name}>
                        <span
                          className="w-2 h-2 rounded-full flex-shrink-0 shadow-2xs"
                          style={{ backgroundColor: res.therapist.color || "#7455A4" }}
                        />
                        <span className="truncate">{res.therapist.name}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-[#7A6F86]/50 italic">—</span>
                    )}
                  </td>

                  {/* Status Column */}
                  <td className="px-3 py-3 whitespace-nowrap">
                    <StatusBadge status={res.status} />
                  </td>

                  {/* Date & Time Column */}
                  <td className="px-3 py-3 whitespace-nowrap text-xs text-[#7A6F86]">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#7A6F86]/70 flex-shrink-0" />
                      <span>{formattedDate}</span>
                    </div>
                  </td>

                  {/* Price Column */}
                  <td className="px-3 py-3 whitespace-nowrap text-xs font-bold text-[#33283D]">
                    <span>{formatCurrency(formattedPrice)}</span>
                  </td>

                  {/* Action Transitions Column */}
                  <td className="px-3 py-3 whitespace-nowrap text-right text-xs">
                    {isRowUpdating ? (
                      <div className="inline-flex items-center gap-1.5 text-xs text-[#7A6F86]">
                        <Spinner className="w-3.5 h-3.5 text-[#7455A4]" />
                        <span>Updating...</span>
                      </div>
                    ) : (
                      <div className="inline-flex items-center justify-end gap-1">
                        {(res.status === "pending" || res.status === "confirmed") && (
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => onEditClick(res)}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#33283D] bg-white hover:bg-[#FAF8FC] rounded-lg transition-colors cursor-pointer border border-[#EAE4F2] shadow-2xs"
                            title={t("common.edit")}
                          >
                            <Edit3 className="w-3 h-3 text-[#7455A4]" />
                            <span>{t("common.edit")}</span>
                          </button>
                        )}

                        {allowedNextStatuses.includes("confirmed") && (
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => onStatusChange(res, "confirmed")}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8F0] rounded-lg transition-colors cursor-pointer border border-[#C9B8E2]"
                            title={t("reservations.confirmReservation")}
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{t("reservations.status.confirmed")}</span>
                          </button>
                        )}

                        {allowedNextStatuses.includes("completed") && (
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => onStatusChange(res, "completed")}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#91A68D] bg-[#91A68D]/15 hover:bg-[#91A68D]/25 rounded-lg transition-colors cursor-pointer border border-[#91A68D]/30"
                            title={t("reservations.completeReservation")}
                          >
                            <CheckCheck className="w-3 h-3" />
                            <span>{t("reservations.status.completed")}</span>
                          </button>
                        )}

                        {allowedNextStatuses.includes("cancelled") && (
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => onStatusChange(res, "cancelled")}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#BE123C] bg-[#FFF1F2] hover:bg-rose-100 rounded-lg transition-colors cursor-pointer border border-[#FECDD3]"
                            title={t("reservations.cancelReservation")}
                          >
                            <XCircle className="w-3 h-3" />
                            <span>{t("common.cancel")}</span>
                          </button>
                        )}

                        {canDelete && (res.status === "pending" || res.status === "cancelled") && (
                          <button
                            type="button"
                            disabled={isRowUpdating}
                            onClick={() => onDeleteClick(res)}
                            className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold text-[#BE123C] bg-white hover:bg-rose-50 rounded-lg transition-colors cursor-pointer border border-[#FECDD3] shadow-2xs disabled:opacity-50"
                            title={t("common.delete")}
                          >
                            <Trash2 className="w-3 h-3 text-[#BE123C]" />
                            <span>{t("common.delete")}</span>
                          </button>
                        )}

                        {!(res.status === "pending" || res.status === "confirmed" || res.status === "cancelled") && allowedNextStatuses.length === 0 && (
                          <span className="text-xs text-[#7A6F86]/60 italic">No actions</span>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards View */}
      <div className="md:hidden divide-y divide-[#EAE4F2]">
        {displayedReservations.map((res) => {
          const clientName = res.client?.full_name || "Unknown Client";
          const serviceName = res.service?.name || "General Service";
          const formattedPrice = res.total_price ?? 0;
          const allowedNextStatuses = ALLOWED_STATUS_TRANSITIONS[res.status] || [];
          const isRowUpdating = updatingId === res.id;

          return (
            <div key={res.id} className="p-4 space-y-3 bg-white">
              {/* Header: Client & Status Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-7 h-7 rounded-full bg-[#F0EAF7] flex items-center justify-center flex-shrink-0">
                    <User className="w-3.5 h-3.5 text-[#7455A4]" />
                  </div>
                  <div className="min-w-0">
                    {res.client?.id ? (
                      <Link
                        href={`/dashboard/clients/${res.client.id}`}
                        className="text-sm font-semibold text-[#33283D] hover:text-[#7455A4] transition-colors truncate block"
                      >
                        {clientName}
                      </Link>
                    ) : (
                      <div className="text-sm font-semibold text-[#33283D] truncate">{clientName}</div>
                    )}
                    <div className="text-xs text-[#7A6F86] truncate">
                      {res.client?.phone || res.client?.email || "No contact info"}
                    </div>
                  </div>
                </div>
                <StatusBadge status={res.status} className="text-[11px] flex-shrink-0" />
              </div>

              {/* Service & Therapist Details */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#33283D]">
                  <Tag className="w-3.5 h-3.5 text-[#9275BC] flex-shrink-0" />
                  <span>{serviceName}</span>
                </div>

                {res.products && res.products.length > 0 && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50">
                    <Package className="w-2.5 h-2.5" />
                    {res.products.reduce((acc, p) => acc + (p.pivot?.quantity ?? 1), 0)} products
                  </span>
                )}

                {res.therapist && (
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-[#FAF8FC] border border-[#EAE4F2] text-[11px] font-medium text-[#33283D]">
                    <span
                      className="w-2 h-2 rounded-full flex-shrink-0"
                      style={{ backgroundColor: res.therapist.color || "#7455A4" }}
                    />
                    <span>{res.therapist.name}</span>
                  </div>
                )}
              </div>

              {/* Date & Price Meta */}
              <div className="flex items-center justify-between text-xs text-[#7A6F86]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#7A6F86]/70 flex-shrink-0" />
                  <span>
                    {res.start_time ? parseNaiveDateTime(res.start_time).toLocaleString() : "Date N/A"}
                  </span>
                </div>
                <span className="font-bold text-[#33283D]">
                  {formatCurrency(formattedPrice)}
                </span>
              </div>

              {/* Mobile Actions */}
              {isRowUpdating ? (
                <div className="flex items-center justify-center gap-1.5 text-xs text-[#7A6F86] py-2 border-t border-[#FAF8FC]">
                  <Spinner className="w-3.5 h-3.5 text-[#7455A4]" />
                  <span>Updating...</span>
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#FAF8FC]">
                  {(res.status === "pending" || res.status === "confirmed") && (
                    <button
                      type="button"
                      disabled={isRowUpdating}
                      onClick={() => onEditClick(res)}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#33283D] bg-white hover:bg-[#FAF8FC] rounded-xl transition-colors cursor-pointer border border-[#EAE4F2] shadow-2xs"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-[#7455A4]" />
                      Edit
                    </button>
                  )}

                  {allowedNextStatuses.includes("confirmed") && (
                    <button
                      type="button"
                      disabled={isRowUpdating}
                      onClick={() => onStatusChange(res, "confirmed")}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8F0] rounded-xl transition-colors cursor-pointer border border-[#C9B8E2]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Confirm
                    </button>
                  )}

                  {allowedNextStatuses.includes("completed") && (
                    <button
                      type="button"
                      disabled={isRowUpdating}
                      onClick={() => onStatusChange(res, "completed")}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#91A68D] bg-[#91A68D]/15 hover:bg-[#91A68D]/25 rounded-xl transition-colors cursor-pointer border border-[#91A68D]/30"
                    >
                      <CheckCheck className="w-3.5 h-3.5" />
                      Complete
                    </button>
                  )}

                  {allowedNextStatuses.includes("cancelled") && (
                    <button
                      type="button"
                      disabled={isRowUpdating}
                      onClick={() => onStatusChange(res, "cancelled")}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#BE123C] bg-[#FFF1F2] hover:bg-rose-100 rounded-xl transition-colors cursor-pointer border border-[#FECDD3]"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      Cancel
                    </button>
                  )}

                  {canDelete && (res.status === "pending" || res.status === "cancelled") && (
                    <button
                      type="button"
                      disabled={isRowUpdating}
                      onClick={() => onDeleteClick(res)}
                      className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#BE123C] bg-white hover:bg-rose-50 rounded-xl transition-colors cursor-pointer border border-[#FECDD3] shadow-2xs disabled:opacity-50 ml-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-[#BE123C]" />
                      Delete
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

