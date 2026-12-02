"use client";

import { useEffect, useState, useCallback, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { Team, Therapist } from "@/types";
import { usePermissions } from "@/lib/permissions";
import { useToast } from "@/context/ToastContext";
import { useLocale } from "@/i18n";
import { TeamBadge, TEAM_COLORS } from "@/components/teams/TeamBadge";
import { TeamFormSlideOver } from "@/components/teams/TeamFormSlideOver";
import { AssignTherapistsSlideOver } from "@/components/teams/AssignTherapistsSlideOver";
import { TherapistFormSlideOver } from "@/components/therapists/TherapistFormSlideOver";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Spinner } from "@/components/ui/Spinner";
import {
  ArrowLeft,
  UsersRound,
  UserPlus,
  Plus,
  Edit3,
  UserMinus,
  Mail,
  Phone,
  AlertCircle,
  RotateCcw,
  Tag,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function TeamDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const teamId = resolvedParams.id;
  const router = useRouter();
  const toast = useToast();
  const { canManageTeams, canManageTherapists } = usePermissions();
  const { t } = useLocale();

  const [team, setTeam] = useState<Team | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);

  const reloadTeam = useCallback(() => {
    setIsLoading(true);
    setReloadToken((prev) => prev + 1);
  }, []);

  // SlideOvers state
  const [isEditTeamOpen, setIsEditTeamOpen] = useState(false);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isTherapistFormOpen, setIsTherapistFormOpen] = useState(false);
  const [editingTherapist, setEditingTherapist] = useState<Therapist | null>(null);

  // Remove therapist from team state
  const [removeTarget, setRemoveTarget] = useState<Therapist | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function fetchTeam() {
      try {
        const data = await apiFetch<Team>(`/teams/${teamId}`);
        if (!ignore) {
          setTeam(data);
          setError(null);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : t("common.error"));
          setIsLoading(false);
        }
      }
    }

    fetchTeam();

    return () => {
      ignore = true;
    };
  }, [teamId, reloadToken, t]);

  const handleOpenAddTherapist = () => {
    setEditingTherapist(null);
    setIsTherapistFormOpen(true);
  };

  const handleOpenEditTherapist = (therapist: Therapist) => {
    setEditingTherapist(therapist);
    setIsTherapistFormOpen(true);
  };

  const handleConfirmRemoveFromTeam = async () => {
    if (!removeTarget) return;
    setIsRemoving(true);
    try {
      await apiFetch(`/therapists/${removeTarget.id}`, {
        method: "PATCH",
        body: JSON.stringify({ team_id: null }),
      });

      toast.success(t("common.success"));
      setRemoveTarget(null);
      reloadTeam();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : t("common.error"));
    } finally {
      setIsRemoving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <Spinner className="w-8 h-8 text-[#7455A4]" />
        <p className="text-sm text-[#7A6F86]">{t("common.loading")}</p>
      </div>
    );
  }

  if (error || !team) {
    return (
      <div className="space-y-4">
        <Link
          href="/dashboard/teams"
          className="inline-flex items-center gap-1.5 text-sm text-[#7455A4] hover:underline font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("common.back")}</span>
        </Link>

        <div className="p-8 bg-white border border-[#EAE4F2] rounded-2xl text-center shadow-xs">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#33283D]">{t("common.noResults")}</h2>
          <p className="text-sm text-[#7A6F86] mt-1 mb-5">
            {error || t("common.error")}
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => reloadTeam()}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FAF8FC] hover:bg-[#F0EAF7] text-[#7455A4] border border-[#EAE4F2] rounded-xl text-xs font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{t("common.retry")}</span>
            </button>
            <button
              onClick={() => router.push("/dashboard/teams")}
              className="px-4 py-2 bg-[#7455A4] hover:bg-[#5E4387] text-white rounded-xl text-xs font-semibold cursor-pointer"
            >
              {t("teams.title")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const colorCfg = TEAM_COLORS[team.color] || TEAM_COLORS.violet;
  const therapists = team.therapists || [];
  const activeCount = therapists.filter((t) => t.is_active ?? true).length;

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb navigation */}
      <div className="flex items-center gap-2 text-sm text-[#7A6F86]">
        <Link
          href="/dashboard/teams"
          className="hover:text-[#7455A4] transition-colors inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("teams.title")}</span>
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#33283D] truncate">{team.name}</span>
      </div>

      {/* Team Header Banner */}
      <div className="bg-white rounded-2xl border border-[#EAE4F2] shadow-xs overflow-hidden">
        {/* Color accent line */}
        <div className={`h-2 w-full ${colorCfg.swatch}`} />

        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-2xl font-bold text-[#33283D]">{team.name}</h1>
              <TeamBadge name={team.color.toUpperCase()} color={team.color} size="sm" />
              {!team.is_active && (
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                  {t("teams.inactive")}
                </span>
              )}
            </div>

            <p className="text-sm text-[#7A6F86] max-w-2xl">
              {team.description || t("teams.noNotes")}
            </p>

            <div className="flex items-center gap-4 pt-1 text-xs text-[#7A6F86]">
              <span>
                <strong className="text-[#33283D] font-semibold">{therapists.length}</strong> {t("teams.totalCount", { count: therapists.length })}
              </span>
              <span>•</span>
              <span>
                <strong className="text-emerald-700 font-semibold">{activeCount}</strong> {t("teams.active")}
              </span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-center">
            {canManageTeams && (
              <button
                type="button"
                onClick={() => setIsEditTeamOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FAF8FC] hover:bg-[#F0EAF7] text-[#7455A4] border border-[#EAE4F2] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{t("teams.editTeam")}</span>
              </button>
            )}

            {canManageTherapists && (
              <>
                <button
                  type="button"
                  onClick={() => setIsAssignOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white hover:bg-[#FAF8FC] text-[#33283D] border border-[#EAE4F2] rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5 text-[#7455A4]" />
                  <span>{t("teams.assignTherapists")}</span>
                </button>

                <button
                  type="button"
                  onClick={handleOpenAddTherapist}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#7455A4] hover:bg-[#5E4387] text-white rounded-xl text-xs font-semibold transition-all shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t("therapists.newTherapist")}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Members Section Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#33283D]">{t("teams.membersTitle")}</h2>
          <p className="text-xs text-[#7A6F86]">
            {t("teams.membersSubtitle")}
          </p>
        </div>

        <Link
          href={`/dashboard/therapists?team_id=${team.id}`}
          className="text-xs text-[#7455A4] hover:underline font-semibold"
        >
          {t("teams.viewAll")} →
        </Link>
      </div>

      {/* Members Table / List */}
      {therapists.length === 0 ? (
        <div className="text-center py-16 px-4 bg-white border border-[#EAE4F2] rounded-2xl shadow-xs">
          <div className="w-12 h-12 bg-[#F0EAF7] text-[#7455A4] rounded-2xl flex items-center justify-center mx-auto mb-3">
            <UsersRound className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#33283D]">{t("teams.noMembers")}</h3>
          <p className="text-xs text-[#7A6F86] max-w-sm mx-auto mt-1 mb-5">
            {t("teams.noMembersDesc")}
          </p>
          {canManageTherapists && (
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsAssignOpen(true)}
                className="px-4 py-2 bg-white hover:bg-[#FAF8FC] text-[#33283D] border border-[#EAE4F2] rounded-xl text-xs font-semibold cursor-pointer"
              >
                {t("teams.assignTherapists")}
              </button>
              <button
                type="button"
                onClick={handleOpenAddTherapist}
                className="px-4 py-2 bg-[#7455A4] hover:bg-[#5E4387] text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                + {t("therapists.newTherapist")}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-[#EAE4F2] rounded-2xl overflow-hidden shadow-xs">
          {/* Mobile Member Roster Cards (< md) */}
          <div className="md:hidden divide-y divide-[#EAE4F2]">
            {therapists.map((therapist) => {
              const isActive = therapist.is_active ?? true;

              return (
                <div key={therapist.id} className="p-4 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-xs flex-shrink-0"
                        style={{ backgroundColor: therapist.color || "#7455A4" }}
                      >
                        {therapist.name.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm text-[#33283D] truncate">
                          {therapist.name}
                        </p>
                        {therapist.notes && (
                          <p className="text-xs text-[#7A6F86] line-clamp-1">
                            {therapist.notes}
                          </p>
                        )}
                      </div>
                    </div>
                    {isActive ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{t("common.active")}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                        <XCircle className="w-3 h-3" />
                        <span>{t("common.inactive")}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A6F86]">
                    {therapist.role_tag && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-medium bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50">
                        <Tag className="w-3 h-3" />
                        <span>{therapist.role_tag}</span>
                      </span>
                    )}
                    {therapist.phone && (
                      <span className="inline-flex items-center gap-1 text-[#33283D]">
                        <Phone className="w-3 h-3 text-[#7A6F86]" />
                        <span>{therapist.phone}</span>
                      </span>
                    )}
                    {therapist.email && (
                      <span className="inline-flex items-center gap-1 truncate max-w-full">
                        <Mail className="w-3 h-3 text-[#7A6F86] shrink-0" />
                        <span className="truncate">{therapist.email}</span>
                      </span>
                    )}
                  </div>

                  {canManageTherapists && (
                    <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#FAF8FC]">
                      <button
                        type="button"
                        onClick={() => handleOpenEditTherapist(therapist)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E4D8F0] rounded-xl transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>{t("common.edit")}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRemoveTarget(therapist)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-xl border border-amber-200 transition-colors cursor-pointer"
                      >
                        <UserMinus className="w-3.5 h-3.5" />
                        <span>{t("teams.removeFromTeam")}</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop & Tablet Table (md+) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#FAF8FC] border-b border-[#EAE4F2] text-[11px] font-bold text-[#7A6F86] uppercase tracking-wider">
                <tr>
                  <th scope="col" className="px-5 py-3.5">
                    {t("therapists.therapistName")}
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    {t("therapists.roleTag")}
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    {t("clients.phone")} / {t("common.email")}
                  </th>
                  <th scope="col" className="px-5 py-3.5">
                    {t("common.status")}
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right">
                    {t("common.actions")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE4F2]">
                {therapists.map((therapist) => {
                  const isActive = therapist.is_active ?? true;

                  return (
                    <tr
                      key={therapist.id}
                      className="hover:bg-[#FAF8FC]/70 transition-colors group"
                    >
                      {/* Name + Color avatar */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-xs flex-shrink-0"
                            style={{ backgroundColor: therapist.color || "#7455A4" }}
                          >
                            {therapist.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <span className="font-semibold text-[#33283D] block">
                              {therapist.name}
                            </span>
                            {therapist.notes && (
                              <span className="text-[11px] text-[#7A6F86] line-clamp-1 max-w-xs">
                                {therapist.notes}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Role Tag */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        {therapist.role_tag ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-[#F0EAF7] text-[#7455A4] border border-[#C9B8E2]/50">
                            <Tag className="w-3 h-3" />
                            <span>{therapist.role_tag}</span>
                          </span>
                        ) : (
                          <span className="text-xs text-[#7A6F86] italic">-</span>
                        )}
                      </td>

                      {/* Contact Info */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="text-xs space-y-0.5">
                          {therapist.phone && (
                            <div className="flex items-center gap-1.5 text-[#33283D]">
                              <Phone className="w-3 h-3 text-[#7A6F86]" />
                              <span>{therapist.phone}</span>
                            </div>
                          )}
                          {therapist.email && (
                            <div className="flex items-center gap-1.5 text-[#7A6F86]">
                              <Mail className="w-3 h-3" />
                              <span>{therapist.email}</span>
                            </div>
                          )}
                          {!therapist.phone && !therapist.email && (
                            <span className="text-[#7A6F86] italic">-</span>
                          )}
                        </div>
                      </td>

                      {/* Active Status */}
                      <td className="px-5 py-4 whitespace-nowrap">
                        {isActive ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>{t("common.active")}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-600 border border-slate-200">
                            <XCircle className="w-3 h-3" />
                            <span>{t("common.inactive")}</span>
                          </span>
                        )}
                      </td>

                      {/* Row Actions */}
                      <td className="px-5 py-4 whitespace-nowrap text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {canManageTherapists && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenEditTherapist(therapist)}
                                title={t("therapists.editTherapist")}
                                className="p-1.5 text-[#7A6F86] hover:text-[#7455A4] hover:bg-[#FAF8FC] rounded-lg transition-colors cursor-pointer"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>

                              <button
                                type="button"
                                onClick={() => setRemoveTarget(therapist)}
                                title={t("teams.removeFromTeam")}
                                className="p-1.5 text-[#7A6F86] hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                              >
                                <UserMinus className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit Team SlideOver */}
      <TeamFormSlideOver
        open={isEditTeamOpen}
        onClose={() => setIsEditTeamOpen(false)}
        team={team}
        onSuccess={() => reloadTeam()}
      />

      {/* Assign Existing Therapists SlideOver */}
      <AssignTherapistsSlideOver
        open={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        team={team}
        onSuccess={() => reloadTeam()}
      />

      {/* Create / Edit Therapist SlideOver */}
      <TherapistFormSlideOver
        open={isTherapistFormOpen}
        onClose={() => setIsTherapistFormOpen(false)}
        therapist={editingTherapist}
        defaultTeamId={team.id}
        onSuccess={() => reloadTeam()}
      />

      {/* Remove from team confirmation dialog */}
      <ConfirmDialog
        open={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={handleConfirmRemoveFromTeam}
        title={t("teams.removeConfirmTitle")}
        confirmLabel={t("teams.removeFromTeam")}
        confirmLoadingLabel={t("common.saving")}
        cancelLabel={t("common.cancel")}
        isConfirming={isRemoving}
      >
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          {t("teams.removeConfirmMessage", { name: removeTarget?.name || "" })}
        </p>
      </ConfirmDialog>
    </div>
  );
}
