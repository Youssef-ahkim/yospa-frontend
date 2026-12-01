"use client";

import { ArrowRight } from "lucide-react";
import { HeroAuthButton } from "@/components/AuthButtons";
import { HeroProductPreview } from "@/components/landing/HeroProductPreview";
import { useLocale } from "@/i18n";

export function LandingHero() {
  const { t } = useLocale();

  return (
    <section className="pt-16 pb-20 lg:pt-24 lg:pb-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-16">
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#57534E]">
            {t("landing.heroBadge")}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#141413] leading-[1.08]">
            {t("landing.heroTitle")}{" "}
            <span className="text-[#57534E]">{t("landing.heroTitleHighlight")}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-2xl">
            {t("landing.heroSubtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142D20] transition-colors"
            >
              <span>{t("landing.requestDemo")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <HeroAuthButton />
          </div>
        </div>

        {/* Interactive App Preview */}
        <HeroProductPreview />
      </div>
    </section>
  );
}
