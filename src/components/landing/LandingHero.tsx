"use client";

import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroAuthButton } from "@/components/AuthButtons";
import { HeroProductPreview } from "@/components/landing/HeroProductPreview";
import { useLocale } from "@/i18n";

export function LandingHero() {
  const { t } = useLocale();

  return (
    <section className="py-12 lg:py-20 bg-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy & CTAs */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4] leading-snug">
              {t("landing.heroBadge")}
            </p>

            <h1 className="text-3xl sm:text-4xl xl:text-[42px] font-semibold tracking-tight text-[#241B2F] leading-[1.15]">
              {t("landing.heroTitle")}{" "}
              <span className="text-[#5C4E70]">{t("landing.heroTitleHighlight")}</span>
            </h1>

            <p className="text-[15px] sm:text-base text-[#4B4257] leading-relaxed">
              {t("landing.heroSubtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[15px] font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] transition-colors"
              >
                <span>{t("landing.requestDemo")}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <HeroAuthButton />
            </div>

            <p className="flex items-start gap-2 text-sm font-medium text-[#4B4257] pt-1">
              <ShieldCheck className="w-4 h-4 text-[#7455A4] mt-0.5 shrink-0" />
              <span>{t("landing.heroTrustStrip")}</span>
            </p>
          </div>

          {/* Right Column: Full Interactive Dashboard Preview Above the Fold */}
          <div className="lg:col-span-7">
            <HeroProductPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
