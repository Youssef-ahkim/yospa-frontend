"use client";

import { useEffect, useState, useMemo } from "react";
import { SlideOver } from "@/components/ui/SlideOver";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/context/ToastContext";
import { apiFetch } from "@/lib/api";
import { Team, Therapist } from "@/types";
import { TeamBadge } from "@/components/teams/TeamBadge";
import { UserPlus, Search, Check, AlertCircle } from "lucide-react";

interface AssignTherapistsSlideOverProps {
  open: boolean;
  onClose: () => void;
  team: Team;
  onSuccess: () => void;
}

export function AssignTherapistsSlideOver({
  open,
  onClose,
  team,
  onSuccess,
}: AssignTherapistsSlideOverProps) {
  const toast = useToast();
  const [therapists, setTherapists] = useState<Therapist[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  // Fetch all therapists when drawer opens
  useEffect(() => {
    if (!open) return;
    let isCancelled = false;

    async function loadTherapists() {
      setIsLoading(true);
      try {
        const res = await apiFetch<Therapist[] | { data: Therapist[] }>("/therapists?all=1");
        if (!isCancelled) {
          const list = Array.isArray(res) ? res : res.data || [];
          setTherapists(list);
          // Pre-select therapists already in this team
          const existingInTeam = list
            .filter((t) => t.team_id === team.id)
            .map((t) => t.id);
          setSelectedIds(existingInTeam);
        }
      } catch (err: unknown) {
        if (!isCancelled) {
          toast.error(err instanceof Error ? err.message : "Failed to load therapists list.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadTherapists();

    return () => {
      isCancelled = true;
    };
  }, [open, team.id, toast]);

  const filteredTherapists = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return therapists;
    return therapists.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        (t.role_tag && t.role_tag.toLowerCase().includes(q)) ||
        (t.email && t.email.toLowerCase().includes(q)) ||
        (t.team && t.team.name.toLowerCase().includes(q))
    );
  }, [therapists, search]);

  const toggleTherapist = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllUnassigned = () => {
    const unassignedIds = therapists
      .filter((t) => !t.team_id || t.team_id === team.id)
      .map((t) => t.id);
    setSelectedIds((prev) => Array.from(new Set([...prev, ...unassignedIds])));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0) {
      toast.error("Please select at least one therapist to assign.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await apiFetch<{ message: string; updated_count: number }>(
        `/teams/${team.id}/assign-therapists`,
        {
          method: "POST",
          body: JSON.stringify({ therapist_ids: selectedIds }),
        }
      );

      toast.success(
        response.message || `Successfully assigned ${response.updated_count ?? selectedIds.length} therapist(s).`
      );
      onSuccess();
      onClose();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to assign therapists.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={`Assign to ${team.name}`}
      description="Select therapists to add to this department. Therapists currently assigned to another team will be reassigned."
      icon={<UserPlus className="w-4 h-4 text-[#7455A4]" />}
      width="max-w-lg"
      footer={
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1 py-2.5 px-4 border border-[#EAE4F2] rounded-xl text-sm font-medium text-[#33283D] bg-white hover:bg-[#FAF8FC] transition-colors cursor-pointer disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="assign-therapists-form"
            disabled={isSubmitting || selectedIds.length === 0}
            className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isSubmitting && <Spinner className="w-4 h-4" />}
            <span>
              {isSubmitting
                ? "Assigning..."
                : `Assign (${selectedIds.length}) Selected`}
            </span>
          </button>
        </div>
      }
    >
      <form id="assign-therapists-form" onSubmit={handleSubmit} className="space-y-4">
        {/* Search & Bulk Action Bar */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="w-4 h-4 text-[#7A6F86] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, role, email..."
              className="w-full pl-9 pr-3.5 py-2 border border-[#EAE4F2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7455A4] focus:border-[#7455A4] text-[#33283D] placeholder-[#7A6F86]"
            />
          </div>
          <div className="flex items-center justify-between text-xs px-0.5">
            <span className="text-[#7A6F86]">
              {selectedIds.length} of {therapists.length} selected
            </span>
            <button
              type="button"
              onClick={handleSelectAllUnassigned}
              className="text-[#7455A4] hover:underline font-medium cursor-pointer"
            >
              Select all unassigned
            </button>
          </div>
        </div>

        {/* List of Therapists */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2">
            <Spinner className="w-6 h-6 text-[#7455A4]" />
            <span className="text-xs text-[#7A6F86]">Loading therapists...</span>
          </div>
        ) : filteredTherapists.length === 0 ? (
          <div className="text-center py-10 px-4 bg-[#FAF8FC] border border-[#EAE4F2] rounded-2xl">
            <AlertCircle className="w-7 h-7 text-[#7A6F86] mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#33283D]">No therapists found</p>
            <p className="text-xs text-[#7A6F86] mt-0.5">
              {search ? "Try adjusting your search terms" : "There are no therapists registered yet."}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#EAE4F2] border border-[#EAE4F2] rounded-xl overflow-hidden max-h-[380px] overflow-y-auto">
            {filteredTherapists.map((t) => {
              const isSelected = selectedIds.includes(t.id);
              const isAlreadyInThisTeam = t.team_id === team.id;
              const isOtherTeam = Boolean(t.team_id && t.team_id !== team.id);

              return (
                <div
                  key={t.id}
                  onClick={() => toggleTherapist(t.id)}
                  className={`p-3.5 flex items-center gap-3 transition-colors cursor-pointer select-none ${
                    isSelected ? "bg-[#F0EAF7]/40" : "hover:bg-[#FAF8FC] bg-white"
                  }`}
                >
                  {/* Custom Checkbox */}
                  <div
                    className={`w-5 h-5 rounded-md border flex items-center justify-center flex-shrink-0 transition-all ${
                      isSelected
                        ? "bg-[#7455A4] border-[#7455A4] text-white"
                        : "border-[#C9B8E2] bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </div>

                  {/* Therapist Color / Avatar dot */}
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0 shadow-2xs"
                    style={{ backgroundColor: t.color || "#7455A4" }}
                  />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-[#33283D] truncate">
                        {t.name}
                      </span>
                      {t.role_tag && (
                        <span className="px-2 py-0.5 text-[11px] font-medium bg-[#F0EAF7] text-[#7455A4] rounded-md">
                          {t.role_tag}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#7A6F86] flex items-center gap-2 mt-0.5 truncate">
                      {t.email && <span>{t.email}</span>}
                      {t.phone && <span>{t.phone}</span>}
                    </div>
                  </div>

                  {/* Team Status Badge */}
                  <div className="flex-shrink-0 text-right">
                    {isAlreadyInThisTeam ? (
                      <span className="text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                        In this team
                      </span>
                    ) : isOtherTeam && t.team ? (
                      <div className="flex flex-col items-end gap-0.5">
                        <span className="text-[10px] text-[#7A6F86]">Currently in:</span>
                        <TeamBadge name={t.team.name} color={t.team.color} size="sm" />
                      </div>
                    ) : (
                      <span className="text-[11px] text-[#7A6F86] bg-[#FAF8FC] px-2 py-0.5 rounded-md border border-[#EAE4F2]">
                        Unassigned
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </form>
    </SlideOver>
  );
}
