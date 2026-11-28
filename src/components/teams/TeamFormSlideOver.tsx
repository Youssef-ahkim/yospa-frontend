"use client";

import { useState } from "react";
import { SlideOver } from "@/components/ui/SlideOver";
import { FormField } from "@/components/ui/FormField";
import { Spinner } from "@/components/ui/Spinner";
import { useToast } from "@/context/ToastContext";
import { apiFetch, ApiError } from "@/lib/api";
import { Team, TeamColor } from "@/types";
import { TEAM_COLORS } from "@/components/teams/TeamBadge";
import { UsersRound, Edit3, Check } from "lucide-react";

interface TeamFormSlideOverProps {
  open: boolean;
  onClose: () => void;
  team: Team | null;
  onSuccess: (savedTeam: Team, isEdit: boolean) => void;
}

const NAME_SUGGESTIONS = [
  "Coiffure",
  "Massage Femmes",
  "Ménage Femmes",
  "Hammam",
  "Esthétique & Onglerie",
  "Accueil",
];

const COLOR_OPTIONS: TeamColor[] = ["violet", "emerald", "amber", "rose", "sky", "slate"];

export function TeamFormSlideOver({
  open,
  onClose,
  team,
  onSuccess,
}: TeamFormSlideOverProps) {
  const toast = useToast();
  const isEdit = Boolean(team);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    color: "violet" as TeamColor,
    is_active: true,
    sort_order: 0,
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [prevOpen, setPrevOpen] = useState(open);
  const [prevTeamId, setPrevTeamId] = useState(team?.id);
  if (open !== prevOpen || team?.id !== prevTeamId) {
    setPrevOpen(open);
    setPrevTeamId(team?.id);
    if (open) {
      setFieldErrors({});
      if (team) {
        setFormData({
          name: team.name || "",
          description: team.description || "",
          color: team.color || "violet",
          is_active: team.is_active ?? true,
          sort_order: team.sort_order ?? 0,
        });
      } else {
        setFormData({
          name: "",
          description: "",
          color: "violet",
          is_active: true,
          sort_order: 0,
        });
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});

    const trimmedName = formData.name.trim();
    const errors: Record<string, string[]> = {};

    if (!trimmedName) {
      errors.name = ["Team name is required."];
    } else if (trimmedName.length > 120) {
      errors.name = ["Team name must not exceed 120 characters."];
    }

    if (formData.description && formData.description.length > 1000) {
      errors.description = ["Description must not exceed 1000 characters."];
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      toast.error("Please review the highlighted errors.");
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        name: trimmedName,
        description: formData.description.trim() || null,
        color: formData.color,
        is_active: formData.is_active,
        sort_order: Number(formData.sort_order) || 0,
      };

      const endpoint = isEdit ? `/teams/${team!.id}` : "/teams";
      const method = isEdit ? "PUT" : "POST";

      const response = await apiFetch<Team | { message?: string; team?: Team }>(endpoint, {
        method,
        body: JSON.stringify(payload),
      });

      const saved: Team =
        "team" in response && response.team
          ? response.team
          : (response as Team);

      const msg =
        "message" in response && response.message
          ? response.message
          : isEdit
          ? "Team updated successfully."
          : "Team created successfully.";

      toast.success(msg);
      onSuccess(saved, isEdit);
      onClose();
    } catch (err: unknown) {
      if (err instanceof ApiError && err.errors) {
        setFieldErrors(err.errors);
        const knownFields = ["name", "description", "color", "is_active", "sort_order"];
        const nonFieldKeys = Object.keys(err.errors).filter((k) => !knownFields.includes(k));
        if (nonFieldKeys.length > 0) {
          toast.error(err.errors[nonFieldKeys[0]][0] || err.message);
        } else {
          toast.error("Validation error. Please check your inputs.");
        }
      } else {
        toast.error(err instanceof Error ? err.message : "Failed to save team.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2 bg-white ${
      fieldErrors[field]
        ? "border-red-300 focus:ring-red-500 focus:border-red-500 bg-red-50"
        : "border-[#EAE4F2] focus:ring-[#7455A4] focus:border-[#7455A4] hover:border-[#C9B8E2] text-[#33283D]"
    }`;

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={isEdit ? "Edit Team" : "New Team"}
      description={
        isEdit
          ? `Update details and department badge for ${team?.name}`
          : "Create a new department to group therapists and manage staffing"
      }
      icon={
        isEdit ? (
          <Edit3 className="w-4 h-4 text-[#7455A4]" />
        ) : (
          <UsersRound className="w-4 h-4 text-[#7455A4]" />
        )
      }
      width="max-w-md"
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
            form="team-form"
            disabled={isSubmitting}
            className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isSubmitting && <Spinner className="w-4 h-4" />}
            <span>{isSubmitting ? "Saving..." : isEdit ? "Save Changes" : "Create Team"}</span>
          </button>
        </div>
      }
    >
      <form id="team-form" onSubmit={handleSubmit} className="space-y-5">
        {/* Team Name */}
        <FormField label="Team / Department Name" required error={fieldErrors.name?.[0]}>
          <input
            type="text"
            required
            maxLength={120}
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            placeholder="e.g. Coiffure, Massage Femmes, Hammam"
            className={inputClass("name")}
            autoFocus
          />

          {/* Quick-suggestion chips */}
          <div className="mt-2 flex flex-wrap gap-1.5">
            <span className="text-[11px] text-[#7A6F86] self-center mr-1">Suggestions:</span>
            {NAME_SUGGESTIONS.map((sug) => (
              <button
                key={sug}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, name: sug }))}
                className="px-2 py-0.5 text-xs bg-[#FAF8FC] hover:bg-[#F0EAF7] text-[#7455A4] border border-[#EAE4F2] hover:border-[#C9B8E2] rounded-lg transition-colors cursor-pointer"
              >
                {sug}
              </button>
            ))}
          </div>
        </FormField>

        {/* Color Palette Selector */}
        <FormField label="Team Color Badge" required error={fieldErrors.color?.[0]}>
          <div className="grid grid-cols-3 gap-2.5">
            {COLOR_OPTIONS.map((c) => {
              const cfg = TEAM_COLORS[c];
              const isSelected = formData.color === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, color: c }))}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                    isSelected
                      ? `${cfg.border} ${cfg.bg} ${cfg.text} ring-2 ${cfg.ring} shadow-xs font-semibold`
                      : "border-[#EAE4F2] bg-white text-[#33283D] hover:bg-[#FAF8FC]"
                  }`}
                >
                  <span className={`w-3 h-3 rounded-full ${cfg.swatch} flex-shrink-0 flex items-center justify-center`}>
                    {isSelected && <Check className="w-2 h-2 text-white stroke-[3]" />}
                  </span>
                  <span className="truncate">{cfg.label}</span>
                </button>
              );
            })}
          </div>
        </FormField>

        {/* Description */}
        <FormField label="Description" error={fieldErrors.description?.[0]}>
          <textarea
            rows={3}
            maxLength={1000}
            value={formData.description}
            onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
            placeholder="Brief description of the department's specialties or scope..."
            className={`${inputClass("description")} resize-none`}
          />
        </FormField>

        {/* Sort Order */}
        <FormField label="Display Order" error={fieldErrors.sort_order?.[0]}>
          <input
            type="number"
            min={0}
            step={1}
            value={formData.sort_order}
            onChange={(e) => setFormData((prev) => ({ ...prev, sort_order: parseInt(e.target.value, 10) || 0 }))}
            className={inputClass("sort_order")}
          />
          <p className="text-xs text-[#7A6F86] mt-1">
            Lower numbers appear first on the overview cards list.
          </p>
        </FormField>

        {/* Active Toggle Switch */}
        <div className="pt-1">
          <div className="flex items-center justify-between p-3.5 bg-[#FAF8FC] border border-[#EAE4F2] rounded-xl">
            <div className="space-y-0.5 pr-4">
              <span className="text-sm font-semibold text-[#33283D]">Active Department</span>
              <p className="text-xs text-[#7A6F86]">
                Inactive teams are hidden from main lists and therapist assignment dropdowns.
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={formData.is_active}
              onClick={() => setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#7455A4] focus:ring-offset-2 ${
                formData.is_active ? "bg-[#7455A4]" : "bg-gray-300"
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  formData.is_active ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>
          {fieldErrors.is_active && (
            <p className="text-xs text-red-600 mt-1">{fieldErrors.is_active[0]}</p>
          )}
        </div>
      </form>
    </SlideOver>
  );
}
