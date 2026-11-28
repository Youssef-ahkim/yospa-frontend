"use client";

import { useEffect, useState, useCallback, Suspense, useMemo } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { Team, Therapist } from "@/types";
import { usePermissions } from "@/lib/permissions";
import { useToast } from "@/context/ToastContext";
import { TeamBadge, TEAM_COLORS } from "@/components/teams/TeamBadge";
import { TeamFormSlideOver } from "@/components/teams/TeamFormSlideOver";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Spinner } from "@/components/ui/Spinner";
import {
  UsersRound,
  Plus,
  Search,
  X,
  Edit3,
  Trash2,
  ChevronRight,
  UserCheck,
  AlertCircle,
  RotateCcw,
  Sparkles,
} from "lucide-react";

export default function TeamsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-24">
          <Spinner className="w-8 h-8 text-[#7455A4]" />
        </div>
      }
    >
      <TeamsContent />
    </Suspense>
  );
}

function TeamsContent() {
  const toast = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { canManageTeams } = usePermissions();

  const searchParam = searchParams.get("search") || "";
  const showInactive = searchParams.get("all") === "1";

  const [searchInput, setSearchInput] = useState(searchParam);
  const [prevSearchParam, setPrevSearchParam] = useState(searchParam);
  if (prevSearchParam !== searchParam) {
    setPrevSearchParam(searchParam);
    setSearchInput(searchParam);
  }

  const updateQuery = useCallback(
    (updates: Record<string, string | number | null | undefined>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, val] of Object.entries(updates)) {
        if (val === null || val === undefined || val === "") {
          params.delete(key);
        } else {
          params.set(key, String(val));
        }
      }
      router.push(`${pathname}?${params.toString()}`);
    },
    [router, pathname, searchParams]
  );

  const [teams, setTeams] = useState<Team[]>([]);
  const [allTherapists, setAllTherapists] = useState<Therapist[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const refreshData = useCallback(() => {
    setIsLoading(true);
    setReloadToken((prev) => prev + 1);
  }, []);

  // Modals state
  const [isSlideOverOpen, setIsSlideOverOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Team | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      try {
        const params = new URLSearchParams();
        if (showInactive) params.set("all", "1");
        if (searchParam) params.set("search", searchParam);

        const qs = params.toString() ? `?${params.toString()}` : "";
        const [teamsRes, therapistsRes] = await Promise.all([
          apiFetch<Team[] | { data: Team[] }>(`/teams${qs}`),
          apiFetch<Therapist[] | { data: Therapist[] }>("/therapists?all=1"),
        ]);

        if (!ignore) {
          const teamsList = Array.isArray(teamsRes) ? teamsRes : teamsRes.data || [];
          const therapistsList = Array.isArray(therapistsRes) ? therapistsRes : therapistsRes.data || [];

          setTeams(teamsList);
          setAllTherapists(therapistsList);
          setError(null);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Failed to load teams data.");
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [showInactive, searchParam, reloadToken]);

  const unassignedCount = useMemo(() => {
    return allTherapists.filter((t) => !t.team_id).length;
  }, [allTherapists]);

  const handleOpenCreate = () => {
    setEditingTeam(null);
    setIsSlideOverOpen(true);
  };

  const handleOpenEdit = (team: Team) => {
    setEditingTeam(team);
    setIsSlideOverOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await apiFetch<{ message: string }>(`/teams/${deleteTarget.id}`, {
        method: "DELETE",
      });
      toast.success(res.message || `Team "${deleteTarget.name}" deleted. Therapists were unassigned.`);
      setDeleteTarget(null);
      refreshData();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to delete team.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-[#33283D]">Teams & Departments</h1>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50">
              {teams.length} {teams.length === 1 ? "team" : "teams"}
            </span>
          </div>
          <p className="text-sm text-[#7A6F86] mt-1">
            Organize practitioners into specialized departments (Coiffure, Massage, Hammam, etc.)
          </p>
        </div>

        {canManageTeams && (
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#7455A4] hover:bg-[#5E4387] text-white rounded-xl text-sm font-semibold transition-all shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>New Team</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-[#EAE4F2] shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateQuery({ search: searchInput });
          }}
          className="relative flex-1 max-w-md"
        >
          <Search className="w-4 h-4 text-[#7A6F86] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search teams by name or description..."
            className="w-full pl-9 pr-8 py-2 text-sm border border-[#EAE4F2] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#7455A4] focus:border-[#7455A4] text-[#33283D] placeholder-[#7A6F86]"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => {
                setSearchInput("");
                updateQuery({ search: null });
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7A6F86] hover:text-[#33283D] p-0.5 rounded-md"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        <div className="flex items-center gap-4 text-sm self-end sm:self-auto">
          <label className="flex items-center gap-2 cursor-pointer select-none text-xs font-medium text-[#7A6F86]">
            <input
              type="checkbox"
              checked={showInactive}
              onChange={(e) => updateQuery({ all: e.target.checked ? "1" : null })}
              className="rounded border-[#C9B8E2] text-[#7455A4] focus:ring-[#7455A4]"
            />
            <span>Show inactive teams</span>
          </label>
        </div>
      </div>

      {/* Error state */}
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-center justify-between text-red-700 text-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
          <button
            onClick={() => refreshData()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 hover:bg-red-200 rounded-lg text-xs font-semibold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry
          </button>
        </div>
      )}

      {/* Loading state */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <Spinner className="w-8 h-8 text-[#7455A4]" />
          <p className="text-sm text-[#7A6F86]">Loading departments & teams...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* All Therapists Shortcut Card */}
          <div className="bg-gradient-to-br from-[#FAF8FC] to-[#F0EAF7]/60 rounded-2xl border border-[#EAE4F2] p-5 shadow-xs flex flex-col justify-between hover:border-[#C9B8E2] transition-all group">
            <div>
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#7455A4]/10 text-[#7455A4] flex items-center justify-center shadow-2xs">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-[#7455A4] border border-[#C9B8E2]">
                  Directory
                </span>
              </div>
              <h2 className="text-lg font-bold text-[#33283D] mt-3">All Therapists</h2>
              <p className="text-xs text-[#7A6F86] mt-1 line-clamp-2">
                Browse the complete directory of therapists across all departments or assign unassigned staff.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#EAE4F2]/80 flex items-center justify-between">
              <div className="text-xs">
                <span className="font-semibold text-[#33283D]">{allTherapists.length}</span> total
                {unassignedCount > 0 && (
                  <span className="ml-2 text-amber-600 font-medium">({unassignedCount} unassigned)</span>
                )}
              </div>
              <Link
                href="/dashboard/therapists"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#7455A4] group-hover:translate-x-0.5 transition-transform"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Team Cards */}
          {teams.map((team) => {
            const colorCfg = TEAM_COLORS[team.color] || TEAM_COLORS.violet;
            const activeCount = team.active_therapists_count ?? 0;
            const totalCount = team.therapists_count ?? 0;

            return (
              <div
                key={team.id}
                className="bg-white rounded-2xl border border-[#EAE4F2] shadow-xs hover:shadow-md hover:border-[#C9B8E2] transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Top Accent Strip */}
                <div className={`h-1.5 w-full ${colorCfg.swatch}`} />

                <div className="p-5 flex-1 flex flex-col">
                  {/* Top line: Badge & Status */}
                  <div className="flex items-center justify-between gap-2">
                    <TeamBadge name={team.name} color={team.color} />
                    <div className="flex items-center gap-1.5">
                      {!team.is_active && (
                        <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                          Inactive
                        </span>
                      )}
                      {canManageTeams && (
                        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(team)}
                            title="Edit Team"
                            className="p-1 text-[#7A6F86] hover:text-[#7455A4] hover:bg-[#FAF8FC] rounded-lg transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(team)}
                            title="Delete Team"
                            className="p-1 text-[#7A6F86] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Name & Description */}
                  <div className="mt-3 flex-1">
                    <Link
                      href={`/dashboard/teams/${team.id}`}
                      className="block text-base font-bold text-[#33283D] hover:text-[#7455A4] transition-colors"
                    >
                      {team.name}
                    </Link>
                    <p className="text-xs text-[#7A6F86] mt-1 line-clamp-2">
                      {team.description || "No specific department notes provided."}
                    </p>
                  </div>

                  {/* Bottom Info & Link */}
                  <div className="mt-5 pt-3.5 border-t border-[#EAE4F2] flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs text-[#7A6F86]">
                      <UsersRound className="w-3.5 h-3.5 text-[#7455A4]" />
                      <span>
                        <strong className="text-[#33283D] font-semibold">{activeCount}</strong> active
                        {totalCount !== activeCount && (
                          <span className="text-[11px] text-[#7A6F86]"> / {totalCount} total</span>
                        )}
                      </span>
                    </div>

                    <Link
                      href={`/dashboard/teams/${team.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#7455A4] hover:text-[#5E4387] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Manage</span>
                      <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State when no teams match */}
      {!isLoading && teams.length === 0 && (
        <div className="text-center py-16 px-4 bg-white border border-[#EAE4F2] rounded-2xl shadow-xs">
          <div className="w-14 h-14 bg-[#F0EAF7] text-[#7455A4] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-2xs">
            <UsersRound className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#33283D]">
            {searchParam ? "No teams match your search" : "No teams created yet"}
          </h3>
          <p className="text-sm text-[#7A6F86] max-w-md mx-auto mt-1 mb-6">
            {searchParam
              ? `No teams found matching "${searchParam}". Clear the search to see all teams.`
              : "Group your practitioners into departments like Coiffure, Massage Femmes, Hammam, and Ménage to streamline bookings and scheduling."}
          </p>

          {canManageTeams && (
            <div className="space-y-4">
              <button
                onClick={handleOpenCreate}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#7455A4] hover:bg-[#5E4387] text-white rounded-xl text-sm font-semibold transition-all shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create Your First Team</span>
              </button>

              {!searchParam && (
                <div className="pt-4 border-t border-[#EAE4F2] max-w-sm mx-auto">
                  <p className="text-xs text-[#7A6F86] mb-2 font-medium flex items-center justify-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#7455A4]" />
                    <span>Popular department setups:</span>
                  </p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {["Coiffure", "Massage Femmes", "Hammam", "Ménage Femmes"].map((sug) => (
                      <button
                        key={sug}
                        type="button"
                        onClick={handleOpenCreate}
                        className="px-2.5 py-1 text-xs bg-[#FAF8FC] hover:bg-[#F0EAF7] text-[#7455A4] border border-[#EAE4F2] rounded-lg cursor-pointer transition-colors"
                      >
                        + {sug}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* SlideOver for Create / Edit Team */}
      <TeamFormSlideOver
        open={isSlideOverOpen}
        onClose={() => setIsSlideOverOpen(false)}
        team={editingTeam}
        onSuccess={() => refreshData()}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title={`Delete Team "${deleteTarget?.name}"?`}
        confirmLabel="Delete Team"
        confirmLoadingLabel="Deleting..."
        isConfirming={isDeleting}
      >
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          Are you sure you want to delete this team? All assigned therapists will become unassigned, but their accounts and appointment records will NOT be deleted.
        </p>
      </ConfirmDialog>
    </div>
  );
}
