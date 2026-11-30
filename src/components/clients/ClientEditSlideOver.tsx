"use client";

import { SlideOver } from "@/components/ui/SlideOver";
import { FormField } from "@/components/ui/FormField";
import { Spinner } from "@/components/ui/Spinner";
import { useLocale } from "@/i18n";
import { Edit3 } from "lucide-react";

interface ClientEditSlideOverProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  formData: {
    full_name: string;
    phone: string;
    email: string;
    notes: string;
  };
  onFormDataChange: (data: ClientEditSlideOverProps["formData"]) => void;
  fieldErrors: Record<string, string[]>;
  isUpdating: boolean;
}

export function ClientEditSlideOver({
  open,
  onClose,
  onSubmit,
  formData,
  onFormDataChange,
  fieldErrors,
  isUpdating,
}: ClientEditSlideOverProps) {
  const { t } = useLocale();
  const inputClass = (field: string) =>
    `w-full px-3.5 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 bg-white transition-colors ${
      fieldErrors[field]
        ? "border-red-300 focus:ring-red-500 focus:border-red-500"
        : "border-[#EAE4F2] focus:ring-[#7455A4] focus:border-[#7455A4] hover:border-[#C9B8E2] text-[#33283D]"
    }`;

  return (
    <SlideOver
      open={open}
      onClose={onClose}
      title={t("clients.editClient")}
      icon={<Edit3 className="w-4 h-4 text-[#7455A4]" />}
      footer={
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 px-4 border border-[#EAE4F2] rounded-xl text-sm font-medium text-[#33283D] bg-white hover:bg-[#FAF8FC] transition-colors cursor-pointer"
          >
            {t("common.cancel")}
          </button>
          <button
            type="submit"
            form="edit-client-form"
            disabled={isUpdating}
            className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            {isUpdating && <Spinner className="w-4 h-4" />}
            {isUpdating ? t("common.saving") : t("common.save")}
          </button>
        </div>
      }
    >
      <form id="edit-client-form" onSubmit={onSubmit} className="space-y-5">
        <FormField label={t("clients.fullName")} required error={fieldErrors.full_name?.[0]}>
          <input
            type="text"
            required
            value={formData.full_name}
            onChange={(e) => onFormDataChange({ ...formData, full_name: e.target.value })}
            className={inputClass("full_name")}
            placeholder="John Doe"
          />
        </FormField>

        <FormField label={t("common.phone")} required error={fieldErrors.phone?.[0]}>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => onFormDataChange({ ...formData, phone: e.target.value })}
            className={inputClass("phone")}
            placeholder="+212 600-000000"
          />
        </FormField>

        <FormField label={t("common.email")} error={fieldErrors.email?.[0]}>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => onFormDataChange({ ...formData, email: e.target.value })}
            className={inputClass("email")}
            placeholder="john@example.com"
          />
        </FormField>

        <FormField label={t("common.notes")} error={fieldErrors.notes?.[0]}>
          <textarea
            rows={4}
            value={formData.notes}
            onChange={(e) => onFormDataChange({ ...formData, notes: e.target.value })}
            className="w-full px-3.5 py-2.5 border border-[#EAE4F2] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#7455A4] focus:border-[#7455A4] hover:border-[#C9B8E2] bg-white text-[#33283D] placeholder-[#7A6F86]/60 transition-colors resize-none"
            placeholder={t("common.notes")}
          />
        </FormField>
      </form>
    </SlideOver>
  );
}
