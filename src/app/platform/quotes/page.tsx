"use client";

import { useState, useEffect, useCallback, Suspense } from "react";
import {
  Building2,
  FileText,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import {
  PaginatedQuoteRequestsResponse,
  QUOTE_STATUSES,
  QuoteRequest,
  QuoteRequestCounts,
  QuoteRequestStatus,
} from "@/types";
import { useAuth } from "@/context/AuthContext";
import { Spinner } from "@/components/ui/Spinner";
import { Pagination } from "@/components/ui/Pagination";
import { QuoteRequestDetailSlideOver } from "@/components/platform/QuoteRequestDetailSlideOver";
import { useLocale } from "@/i18n";

const STATUS_TABS: Array<"all" | QuoteRequestStatus> = [
  "all",
  "new",
  "contacted",
  "qualified",
  "converted",
  "rejected",
];

const EMPTY_COUNTS: QuoteRequestCounts = {
  new: 0,
  contacted: 0,
  qualified: 0,
  converted: 0,
  rejected: 0,
};

function PlatformQuotesContent() {
  const { user, isLoading: authLoading } = useAuth();
  const { t, formatDate } = useLocale();

  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [counts, setCounts] = useState<QuoteRequestCounts>(EMPTY_COUNTS);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [perPage, setPerPage] = useState(15);

  const [statusFilter, setStatusFilter] = useState<"all" | QuoteRequestStatus>("all");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  const canManagePlatform = user?.role === "superuser";

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!canManagePlatform) return;
    let active = true;

    const params = new URLSearchParams();
    params.set("page", String(page));
    if (statusFilter !== "all") params.set("status", statusFilter);
    if (debouncedSearch) params.set("search", debouncedSearch);

    apiFetch<PaginatedQuoteRequestsResponse>(
      `/platform/quote-requests?${params.toString()}`
    )
      .then((res) => {
        if (!active) return;
        setQuotes(res.data || []);
        setCounts(res.counts || EMPTY_COUNTS);
        setLastPage(res.last_page || 1);
        setTotal(res.total || 0);
        setPerPage(res.per_page || 15);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof ApiError ? err.message : t("common.error"));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [canManagePlatform, page, statusFilter, debouncedSearch, refreshTick, t]);

  const triggerReload = useCallback(() => {
    setLoading(true);
    setRefreshTick((n) => n + 1);
  }, []);

  if (authLoading) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!canManagePlatform) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-white border border-[#EAE4F2] rounded-3xl text-center shadow-xs">
        <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-200">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-bold text-[#33283D] mb-2">{t("staff.accessRestricted")}</h2>
        <p className="text-sm text-[#7A6F86] max-w-md mx-auto">
          {t("staff.accessRestrictedDesc")}
        </p>
      </div>
    );
  }

  const totalAllCount =
    counts.new + counts.contacted + counts.qualified + counts.converted + counts.rejected;

  const handleUpdated = (updated: QuoteRequest) => {
    setSelectedQuote(updated);
    triggerReload();
  };

  const handleDeleted = () => {
    setSelectedQuote(null);
    triggerReload();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold text-[#33283D] tracking-tight">
              {t("quotes.pageTitle")}
            </h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/60">
              {totalAllCount} {t("common.total")}
            </span>
          </div>
          <p className="mt-1 text-sm text-[#7A6F86]">{t("quotes.pageSubtitle")}</p>
        </div>
      </div>

      {/* Status Summary Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {STATUS_TABS.map((tab) => {
          const isActive = statusFilter === tab;
          const count = tab === "all" ? totalAllCount : counts[tab];
          const label =
            tab === "all" ? t("quotes.allStatuses") : t(`quotes.statuses.${tab}`);

          return (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setStatusFilter(tab);
                setPage(1);
              }}
              className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? "bg-[#7455A4] text-white border-[#7455A4] shadow-xs"
                  : "bg-white text-[#5A4D66] border-[#EAE4F2] hover:border-[#C9B8E2] hover:bg-[#FAF8FC]"
              }`}
            >
              <span>{label}</span>
              <span
                className={`px-1.5 py-0.5 rounded-md text-[11px] font-bold tabular-nums ${
                  isActive ? "bg-white/20 text-white" : "bg-[#F0EAF7] text-[#7455A4]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="p-4 bg-white border border-[#EAE4F2] rounded-2xl shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#A195AD] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t("quotes.searchPlaceholder")}
            className="w-full pl-9 pr-9 py-2.5 min-h-[42px] text-xs rounded-xl border border-[#EAE4F2] bg-white text-[#33283D] placeholder:text-[#A195AD] focus:outline-hidden focus:ring-2 focus:ring-[#7455A4]/20 focus:border-[#7455A4]"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              aria-label={t("common.close")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7A6F86] hover:text-[#33283D] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {(searchInput || statusFilter !== "all") && (
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              setStatusFilter("all");
              setPage(1);
            }}
            className="px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E5DAF3] transition-colors cursor-pointer shrink-0"
          >
            {t("quotes.resetFilters")}
          </button>
        )}
      </div>

      {/* Error Banner */}
      {error && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center justify-between gap-3">
          <span>{error}</span>
          <button
            type="button"
            onClick={triggerReload}
            className="text-xs font-semibold underline cursor-pointer"
          >
            {t("common.retry")}
          </button>
        </div>
      )}

      {/* List / Table */}
      {loading ? (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl p-12 flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      ) : quotes.length === 0 ? (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl p-12 text-center space-y-2 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#33283D]">{t("quotes.emptyTitle")}</h3>
          <p className="text-xs text-[#7A6F86] max-w-sm mx-auto">{t("quotes.emptyDesc")}</p>
        </div>
      ) : (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl overflow-hidden shadow-xs">
          {/* Mobile / Tablet Cards (< md) */}
          <div className="md:hidden divide-y divide-[#EAE4F2]">
            {quotes.map((q) => {
              const cfg = QUOTE_STATUSES[q.status] ?? QUOTE_STATUSES.new;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedQuote(q)}
                  className="w-full text-left p-4 space-y-2.5 hover:bg-[#FAF8FC] transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#33283D] truncate">{q.spa_name}</p>
                      <p className="text-xs text-[#7A6F86] truncate">{q.full_name}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${cfg.badgeClass}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dotClass}`} />
                      {t(`quotes.statusSingle.${q.status}`)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5A4D66]">
                    <span className="inline-flex items-center gap-1">
                      <Phone className="w-3 h-3 text-[#9275BC]" />
                      {q.phone}
                    </span>
                    <span className="inline-flex items-center gap-1 truncate max-w-full">
                      <Mail className="w-3 h-3 text-[#9275BC] shrink-0" />
                      <span className="truncate">{q.email}</span>
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-[#FAF8FC] text-xs">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#F0EAF7] text-[#7455A4] font-semibold">
                      {t(`quotes.plans.${q.plan_interest}`)}
                    </span>
                    <span className="text-[11px] text-[#7A6F86]">{formatDate(q.created_at)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Desktop Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8FC] border-b border-[#EAE4F2] text-[#7A6F86] font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-5 py-3.5">{t("quotes.colSpaContact")}</th>
                  <th className="px-4 py-3.5">{t("quotes.colContactInfo")}</th>
                  <th className="px-4 py-3.5">{t("quotes.colLocation")}</th>
                  <th className="px-4 py-3.5">{t("quotes.colPlan")}</th>
                  <th className="px-4 py-3.5">{t("common.status")}</th>
                  <th className="px-5 py-3.5 text-right">{t("quotes.colDate")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4F2]/70">
                {quotes.map((q) => {
                  const cfg = QUOTE_STATUSES[q.status] ?? QUOTE_STATUSES.new;
                  return (
                    <tr
                      key={q.id}
                      onClick={() => setSelectedQuote(q)}
                      className="hover:bg-[#FAF8FC] transition-colors cursor-pointer"
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                            <Building2 className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <p className="font-bold text-[#33283D] truncate max-w-[200px]">
                              {q.spa_name}
                            </p>
                            <p className="text-[11px] text-[#7A6F86] truncate max-w-[200px]">
                              {q.full_name}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 space-y-0.5">
                        <p className="text-[#33283D] font-medium">{q.phone}</p>
                        <p className="text-[11px] text-[#7A6F86] truncate max-w-[200px]">{q.email}</p>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1 text-[#33283D]">
                          <MapPin className="w-3 h-3 text-[#9275BC] shrink-0" />
                          <span>{q.city || "—"}</span>
                        </div>
                        <p className="text-[11px] text-[#7A6F86]">
                          {t("quotes.branchesCountLabel", { count: q.branches_count })}
                        </p>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50">
                          {t(`quotes.plans.${q.plan_interest}`)}
                        </span>
                      </td>

                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${cfg.badgeClass}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${cfg.dotClass}`} />
                          {t(`quotes.statusSingle.${q.status}`)}
                        </span>
                      </td>

                      <td className="px-5 py-3.5 text-right whitespace-nowrap text-[#7A6F86]">
                        {formatDate(q.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Pagination */}
      {total > perPage && (
        <Pagination
          currentPage={page}
          lastPage={lastPage}
          total={total}
          perPage={perPage}
          onPageChange={setPage}
        />
      )}

      {/* Detail SlideOver */}
      {selectedQuote && (
        <QuoteRequestDetailSlideOver
          key={selectedQuote.id}
          quote={selectedQuote}
          onClose={() => setSelectedQuote(null)}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      )}
    </div>
  );
}

export default function PlatformQuotesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[400px] flex items-center justify-center">
          <Spinner size="lg" />
        </div>
      }
    >
      <PlatformQuotesContent />
    </Suspense>
  );
}
