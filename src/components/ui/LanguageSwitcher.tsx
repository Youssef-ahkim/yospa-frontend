"use client";

import React from "react";
import { useLocale } from "@/i18n";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  className?: string;
  showIcon?: boolean;
  variant?: "default" | "editorial";
}

export function LanguageSwitcher({
  className = "",
  showIcon = true,
  variant = "default",
}: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();

  if (variant === "editorial") {
    return (
      <div
        role="group"
        aria-label="Language selection"
        className={`inline-flex items-center p-0.5 rounded-lg bg-[#F4F0EA] border border-[#E5E0D8] select-none ${className}`}
      >
        <button
          type="button"
          aria-pressed={locale === "fr"}
          onClick={() => setLocale("fr")}
          className={`px-2.5 py-1 text-xs rounded-md transition-colors font-medium cursor-pointer ${
            locale === "fr"
              ? "bg-[#1B3B2B] text-white"
              : "text-[#57534E] hover:text-[#141413]"
          }`}
        >
          FR
        </button>
        <button
          type="button"
          aria-pressed={locale === "en"}
          onClick={() => setLocale("en")}
          className={`px-2.5 py-1 text-xs rounded-md transition-colors font-medium cursor-pointer ${
            locale === "en"
              ? "bg-[#1B3B2B] text-white"
              : "text-[#57534E] hover:text-[#141413]"
          }`}
        >
          EN
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center p-0.5 rounded-xl bg-[#F0EAF7]/80 border border-[#C9B8E2]/60 shadow-2xs select-none ${className}`}
    >
      {showIcon && (
        <span className="pl-1.5 pr-1 text-[#7455A4]" aria-hidden="true">
          <Globe className="w-3.5 h-3.5" />
        </span>
      )}
      <button
        type="button"
        aria-pressed={locale === "fr"}
        onClick={() => setLocale("fr")}
        className={`px-3 py-1.5 text-xs rounded-lg transition-all font-semibold cursor-pointer ${
          locale === "fr"
            ? "bg-[#7455A4] text-white shadow-xs"
            : "text-[#7455A4] hover:text-[#5E4387] hover:bg-white/60"
        }`}
      >
        FR
      </button>
      <button
        type="button"
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
        className={`px-3 py-1.5 text-xs rounded-lg transition-all font-semibold cursor-pointer ${
          locale === "en"
            ? "bg-[#7455A4] text-white shadow-xs"
            : "text-[#7455A4] hover:text-[#5E4387] hover:bg-white/60"
        }`}
      >
        EN
      </button>
    </div>
  );
}
