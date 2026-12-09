"use client";

import { useState } from "react";
import {
  Building2,
  Calendar,
  FileText,
  Mail,
  MapPin,
  Phone,
  Save,
  Trash2,
  Users,
} from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import {
  QUOTE_STATUSES,
  QuoteRequest,
  QuoteRequestStatus,
} from "@/types";
import { SlideOver } from "@/components/ui/SlideOver";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/context/ToastContext";
import { useLocale } from "@/i18n";

interface QuoteRequestDetailSlideOverProps {
  quote: QuoteRequest | null;
  onClose: () => void;
  onUpdated: (updated: QuoteRequest) => void;
  onDeleted: (deletedId: number) => void;
}

const ALL_STATUSES: QuoteRequestStatus[] = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "rejected",
];

export function QuoteRequestDetailSlideOver({
  quote,
  onClose,
  onUpdated,
  onDeleted,
}: QuoteRequestDetailSlideOverProps) {
  const { t, formatDate } = useLocale();
  const toast = useToast();

  const [status, setStatus] = useState<QuoteRequestStatus>(quote?.status ?? "new");
  const [adminNotes, setAdminNotes] = useState<string>(quote?.admin_notes ?? "");
  const [saving, setSaving] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  if (!quote) return null;

  const statusConfig = QUOTE_STATUSES[quote.status] ?? QUOTE_STATUSES.new;

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await apiFetch<QuoteRequest>(`/platform/quote-requests/${quote.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          status,
          admin_notes: adminNotes.trim() || null,
        }),
      });
      toast.success(t("quotes.savedToast"));
      onUpdated(updated);
    } catch (err: unknown) {
      toast.error(err instanceof ApiError ? err.message : t("common.error"));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await apiFetch(`/platform/quote-requests/${quote.id}`, {
        method: "DELETE",
      });
      toast.success(t("quotes.deletedToast"));
      setDeleteConfirmOpen(false);
      onDeleted(quote.id);
    } catch (err: unknown) {
      toast.error(err instanceof ApiError ? err.message : t("common.error"));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <SlideOver
        open={Boolean(quote)}
        onClose={onClose}
        title={quote.spa_name}
        description={t("quotes.detailTitle")}
        icon={<FileText className="w-4 h-4 text-[#7455A4]" />}
        width="max-w-lg"
        footer={
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setDeleteConfirmOpen(true)}
              disabled={saving || deleting}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{t("quotes.deleteButton")}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold text-[#5A4D66] bg-white hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors cursor-pointer"
              >
                {t("common.close")}
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-xs transition-all cursor-pointer disabled:opacity-60"
              >
                {saving ? <Spinner className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
                <span>{saving ? t("quotes.saving") : t("quotes.saveChanges")}</span>
              </button>
            </div>
          </div>
        }
      >
        <div className="space-y-5">
          {/* Status + Plan Header Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusConfig.badgeClass}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${statusConfig.dotClass}`} />
              {t(`quotes.statusSingle.${quote.status}`)}
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/60">
              {t(`quotes.plans.${quote.plan_interest}`)}
            </span>
          </div>

          {/* Prospect Details Card */}
          <div className="rounded-2xl bg-[#FAF8FC] border border-[#EAE4F2] p-4 space-y-3 text-sm">
            <div>
              <p className="text-base font-bold text-[#33283D]">{quote.full_name}</p>
              <p className="text-xs text-[#7A6F86] flex items-center gap-1.5 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-[#7455A4]" />
                <span>{quote.spa_name}</span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-[#EAE4F2] text-xs">
              <a
                href={`mailto:${quote.email}`}
                className="flex items-center gap-2 text-[#33283D] hover:text-[#7455A4] truncate"
              >
                <Mail className="w-3.5 h-3.5 text-[#9275BC] shrink-0" />
                <span className="truncate">{quote.email}</span>
              </a>
              <a
                href={`tel:${quote.phone}`}
                className="flex items-center gap-2 text-[#33283D] hover:text-[#7455A4]"
              >
                <Phone className="w-3.5 h-3.5 text-[#9275BC] shrink-0" />
                <span>{quote.phone}</span>
              </a>
              <div className="flex items-center gap-2 text-[#5A4D66]">
                <MapPin className="w-3.5 h-3.5 text-[#9275BC] shrink-0" />
                <span>
                  {quote.city || "—"} · {t("quotes.branchesCountLabel", { count: quote.branches_count })}
                </span>
              </div>
              {quote.team_size && (
                <div className="flex items-center gap-2 text-[#5A4D66]">
                  <Users className="w-3.5 h-3.5 text-[#9275BC] shrink-0" />
                  <span>{quote.team_size}</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 border-t border-[#EAE4F2] text-[11px] text-[#7A6F86]">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {t("quotes.submittedAt")}: {formatDate(quote.created_at)}
              </span>
              {quote.contacted_at && (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                  <Calendar className="w-3 h-3" />
                  {t("quotes.contactedAt")}: {formatDate(quote.contacted_at)}
                </span>
              )}
            </div>
          </div>

          {/* Prospect Message */}
          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#7A6F86]">
              {t("quotes.clientMessage")}
            </h3>
            <div className="rounded-2xl border border-[#EAE4F2] bg-white p-4 text-sm text-[#33283D] leading-relaxed whitespace-pre-wrap">
              {quote.message || (
                <span className="text-[#9B8FA8] italic">{t("quotes.noMessage")}</span>
              )}
            </div>
          </div>

          {/* Admin Status & Notes Controls */}
          <div className="space-y-4 pt-2 border-t border-[#EAE4F2]">
            <div className="space-y-1.5">
              <label htmlFor="quote-admin-status" className="block text-xs font-semibold text-[#33283D]">
                {t("quotes.statusLabel")}
              </label>
              <select
                id="quote-admin-status"
                value={status}
                onChange={(e) => setStatus(e.target.value as QuoteRequestStatus)}
                disabled={saving}
                className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-white text-sm font-medium text-[#33283D] focus:border-[#7455A4] focus:outline-none"
              >
                {ALL_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {t(`quotes.statusSingle.${st}`)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="quote-admin-notes" className="block text-xs font-semibold text-[#33283D]">
                {t("quotes.adminNotes")}
              </label>
              <textarea
                id="quote-admin-notes"
                rows={4}
                maxLength={3000}
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                placeholder={t("quotes.adminNotesPlaceholder")}
                disabled={saving}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-white text-sm text-[#33283D] placeholder-[#9B8FA8] focus:border-[#7455A4] focus:outline-none resize-y"
              />
            </div>
          </div>
        </div>
      </SlideOver>

      <ConfirmDialog
        open={deleteConfirmOpen}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleDelete}
        title={t("quotes.deleteTitle")}
        description={t("quotes.deleteDesc", { name: quote.full_name, spa: quote.spa_name })}
        confirmLabel={t("quotes.deleteButton")}
        isConfirming={deleting}
      />
    </>
  );
}
