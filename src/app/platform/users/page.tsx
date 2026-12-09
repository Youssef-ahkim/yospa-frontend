"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { apiFetch, ApiError } from "@/lib/api";
import {
  PaginatedPlatformUsersResponse,
  PlatformUser,
  PlatformUserActivityFilter,
} from "@/types";
import { useLocale } from "@/i18n";
import { UserPresenceBadge } from "@/components/platform/UserPresenceBadge";
import { EditPlatformUserSlideOver } from "@/components/platform/EditPlatformUserSlideOver";
import { Spinner } from "@/components/ui/Spinner";
import {
  Users,
  Search,
  X,
  AlertCircle,
  RotateCcw,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const ACTIVITY_TABS: PlatformUserActivityFilter[] = [
  "all",
  "online",
  "active_7d",
  "inactive_14d",
  "never",
];

function isValidActivityFilter(value: string | null): value is PlatformUserActivityFilter {
  return value !== null && (ACTIVITY_TABS as string[]).includes(value);
}

export default function PlatformUsersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-24">
          <Spinner className="w-8 h-8 text-[#7455A4]" />
        </div>
      }
    >
      <PlatformUsersContent />
    </Suspense>
  );
}

function PlatformUsersContent() {
  const { t } = useLocale();
  const searchParams = useSearchParams();
  const initialActivityParam = searchParams.get("activity");
  const initialActivity: PlatformUserActivityFilter = isValidActivityFilter(initialActivityParam)
    ? initialActivityParam
    : "all";

  const [users, setUsers] = useState<PlatformUser[]>([]);
  const [counts, setCounts] = useState<PaginatedPlatformUsersResponse["counts"]>({
    total: 0,
    online: 0,
    active_7d: 0,
    inactive_14d: 0,
    never: 0,
  });
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activityFilter, setActivityFilter] =
    useState<PlatformUserActivityFilter>(initialActivity);
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedUser, setSelectedUser] = useState<PlatformUser | null>(null);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchInput]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams();
    params.set("page", String(page));
    params.set("per_page", "25");
    if (activityFilter !== "all") {
      params.set("activity", activityFilter);
    }
    if (debouncedSearch) {
      params.set("search", debouncedSearch);
    }

    apiFetch<PaginatedPlatformUsersResponse>(`/platform/users?${params.toString()}`)
      .then((res) => {
        if (!active) return;
        setUsers(res.data);
        setCounts(res.counts);
        setLastPage(res.last_page);
        setTotal(res.total);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (err instanceof ApiError) {
          setError(err.message);
        } else {
          setError("Failed to load platform users.");
        }
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [page, activityFilter, debouncedSearch, reloadTick]);

  const getTabCount = (tab: PlatformUserActivityFilter): number => {
    switch (tab) {
      case "all":
        return counts.total;
      case "online":
        return counts.online;
      case "active_7d":
        return counts.active_7d;
      case "inactive_14d":
        return counts.inactive_14d;
      case "never":
        return counts.never;
    }
  };

  const handleUserSaved = (updated: PlatformUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updated.id ? { ...u, ...updated } : u))
    );
  };

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <h1 className="text-2xl font-bold text-[#1A1626] tracking-tight">
              {t("platform.users")}
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 tabular-nums">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {t("platform.onlineCount", { count: counts.online })}
            </span>
          </div>
          <p className="text-sm text-[#7A6F86] mt-0.5">
            {t("platform.usersSubtitle")}
          </p>
        </div>
      </div>

      {/* ── Activity Quick Filter Pills ── */}
      <div className="bg-white border border-[#EAE4F2] rounded-2xl p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
          {ACTIVITY_TABS.map((tab) => {
            const isSelected = activityFilter === tab;
            const tabCount = getTabCount(tab);

            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActivityFilter(tab);
                  setPage(1);
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer min-h-[40px] border ${
                  isSelected
                    ? "bg-[#7455A4] text-white border-[#7455A4] shadow-xs"
                    : "bg-[#FAF8FC] text-[#5A4D66] border-[#EAE4F2] hover:bg-[#F0EAF7]/70 hover:text-[#33283D]"
                }`}
              >
                {tab === "online" && (
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSelected ? "bg-emerald-300" : "bg-emerald-500"
                    }`}
                  />
                )}
                <span>{t(`platform.activityFilters.${tab}`)}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold tabular-nums ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#7A6F86] border border-[#EAE4F2]"
                  }`}
                >
                  {tabCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9275BC] w-4 h-4 pointer-events-none" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder={t("platform.searchUsers")}
            className="w-full pl-10 pr-10 py-2 bg-[#FAF8FC] border border-[#EAE4F2] rounded-xl text-xs sm:text-sm text-[#1A1626] placeholder-[#9275BC]/70 focus:outline-none focus:ring-2 focus:ring-[#7455A4]/20 focus:border-[#7455A4] transition-all min-h-[40px]"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#9275BC] hover:text-[#33283D] p-1 rounded-lg hover:bg-[#F0EAF7] transition-colors min-w-[28px] min-h-[28px] flex items-center justify-center cursor-pointer"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* ── Content ── */}
      {error ? (
        <div className="p-6 bg-red-50 border border-red-200 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
            <p className="text-xs font-medium text-red-700">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setIsLoading(true);
              setError(null);
              setReloadTick((n) => n + 1);
            }}
            className="flex items-center gap-1.5 px-4 py-2 bg-red-600 text-white rounded-xl text-xs font-semibold hover:bg-red-700 transition-colors cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t("common.retry")}
          </button>
        </div>
      ) : isLoading ? (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl p-6 space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center justify-between py-3 border-b border-[#FAF8FC] last:border-none"
            >
              <div className="space-y-1.5">
                <div className="h-4 bg-gray-100 rounded w-44 animate-pulse" />
                <div className="h-3 bg-gray-100 rounded w-32 animate-pulse" />
              </div>
              <div className="h-6 bg-gray-100 rounded-full w-24 animate-pulse" />
            </div>
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl p-12 text-center shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-[#7455A4] flex items-center justify-center mx-auto mb-3">
            <Users size={24} />
          </div>
          <h2 className="text-base font-semibold text-[#1A1626]">
            {t("platform.noUsersFound")}
          </h2>
          <p className="text-xs text-[#7A6F86] mt-1 max-w-sm mx-auto">
            {t("platform.noUsersMatch")}
          </p>
          {(activityFilter !== "all" || searchInput) && (
            <button
              type="button"
              onClick={() => {
                setActivityFilter("all");
                setSearchInput("");
                setPage(1);
              }}
              className="mt-4 px-4 py-2 rounded-xl text-xs font-semibold bg-[#F0EAF7] text-[#7455A4] hover:bg-[#E4D8EE] transition-colors cursor-pointer min-h-[40px]"
            >
              {t("platform.clearFilters")}
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl shadow-sm overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FAF8FC] border-b border-[#EAE4F2] text-[#7A6F86] font-semibold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-3.5">{t("common.name")}</th>
                  <th className="px-4 py-3.5">{t("platform.spas")}</th>
                  <th className="px-4 py-3.5">{t("staff.role")}</th>
                  <th className="px-4 py-3.5">{t("common.status")}</th>
                  <th className="px-4 py-3.5">{t("platform.activityColumn")}</th>
                  <th className="px-6 py-3.5 text-right">{t("common.actions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4F2]/60">
                {users.map((u) => (
                  <tr
                    key={u.id}
                    className="hover:bg-[#FAF8FC]/70 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-sm text-[#1A1626]">
                        {u.name}
                      </div>
                      <div className="text-[11px] text-[#7A6F86] font-mono mt-0.5">
                        {u.email}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {u.spa ? (
                        <Link
                          href={`/platform/spas/${u.spa.id}`}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7455A4] hover:underline"
                        >
                          <Building2 size={13} className="flex-shrink-0" />
                          <span>{u.spa.name}</span>
                        </Link>
                      ) : (
                        <span className="text-[#9275BC]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-[#7455A4] border border-[#C9B8E2]/60">
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          u.is_active
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : "bg-gray-100 text-gray-600 border-gray-200"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            u.is_active ? "bg-emerald-500" : "bg-gray-400"
                          }`}
                        />
                        {u.is_active ? t("common.active") : t("common.inactive")}
                      </span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <UserPresenceBadge
                        isOnline={u.is_online}
                        lastSeenAt={u.last_seen_at}
                      />
                    </td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedUser(u);
                          setIsEditOpen(true);
                        }}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8EE] transition-colors cursor-pointer min-h-[36px]"
                      >
                        {t("common.edit")}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden divide-y divide-[#EAE4F2]/70">
            {users.map((u) => (
              <div key={u.id} className="p-4 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm text-[#1A1626] truncate">
                      {u.name}
                    </h3>
                    <p className="text-xs text-[#7A6F86] font-mono break-all">
                      {u.email}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border flex-shrink-0 ${
                      u.is_active
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        u.is_active ? "bg-emerald-500" : "bg-gray-400"
                      }`}
                    />
                    {u.is_active ? t("common.active") : t("common.inactive")}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <UserPresenceBadge
                    isOnline={u.is_online}
                    lastSeenAt={u.last_seen_at}
                  />
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-[#7455A4]">
                    {u.role}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  {u.spa ? (
                    <Link
                      href={`/platform/spas/${u.spa.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7455A4] hover:underline truncate"
                    >
                      <Building2 size={13} className="flex-shrink-0" />
                      <span className="truncate">{u.spa.name}</span>
                    </Link>
                  ) : (
                    <span className="text-xs text-[#9275BC]">—</span>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUser(u);
                      setIsEditOpen(true);
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8EE] transition-colors cursor-pointer min-h-[40px] flex-shrink-0"
                  >
                    {t("common.edit")}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Footer */}
          {lastPage > 1 && (
            <div className="px-6 py-3.5 border-t border-[#EAE4F2] bg-[#FAF8FC] flex items-center justify-between gap-3 text-xs text-[#7A6F86]">
              <span className="tabular-nums">
                {total} {t("platform.users").toLowerCase()} · {page} / {lastPage}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#EAE4F2] text-[#33283D] font-semibold disabled:opacity-40 cursor-pointer min-h-[36px]"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  disabled={page >= lastPage}
                  onClick={() => setPage((p) => Math.min(lastPage, p + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-[#EAE4F2] text-[#33283D] font-semibold disabled:opacity-40 cursor-pointer min-h-[36px]"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Edit User Slide-Over */}
      <EditPlatformUserSlideOver
        open={isEditOpen}
        onClose={() => {
          setIsEditOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        onSuccess={handleUserSaved}
      />
    </div>
  );
}
