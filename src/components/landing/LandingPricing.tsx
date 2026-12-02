"use client";

import { ArrowRight, Check, Gift, MessageCircle, Settings2, Sparkles } from "lucide-react";
import { useLocale } from "@/i18n";

interface LandingPricingProps {
  onSelectPlan: (planName: string) => void;
}

export function LandingPricing({ onSelectPlan }: LandingPricingProps) {
  const { t } = useLocale();

  const proFeatures = [
    t("landing.pricingTier2F1"),
    t("landing.pricingTier2F2"),
    t("landing.pricingTier2F3"),
    t("landing.pricingTier2F4"),
    t("landing.pricingTier2F5"),
    t("landing.pricingTier2F6"),
  ];

  const handlePlanClick = (planName: string) => {
    onSelectPlan(planName);
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#FAF8FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
            {t("landing.pricingEyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#33283D] tracking-tight">
            {t("landing.pricingTitle")}
          </h2>
          <p className="text-base text-[#5A4D66] leading-relaxed">
            {t("landing.pricingSubtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Primary PRO Plan Card — 199 DH / mois */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1A1324] via-[#261B36] to-[#33283D] text-white p-7 sm:p-10 shadow-2xl shadow-[#33283D]/20 flex flex-col justify-between">
            {/* Subtle decorative orb matching flyer */}
            <div
              aria-hidden="true"
              className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#7455A4]/25 blur-2xl pointer-events-none"
            />

            <div className="relative space-y-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9B8E2]">
                  {t("landing.pricingTier2Name")}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-[#F5D796]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t("landing.pricingPopularBadge")}
                </span>
              </div>

              <div className="space-y-2 pb-6 border-b border-white/10">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums">
                    {t("landing.pricingTier2Price")}
                  </span>
                  <span className="text-lg font-semibold text-[#C9B8E2]">
                    {t("landing.pricingPerMonth")}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#E5DAF3]">
                  {t("landing.pricingTier2Desc")}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {proFeatures.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-white/90">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#7455A4] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative pt-8">
              <button
                type="button"
                onClick={() => handlePlanClick(t("landing.pricingTier1Name"))}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm sm:text-base font-semibold bg-[#7455A4] hover:bg-[#8666B8] text-white shadow-lg shadow-[#7455A4]/30 transition-all cursor-pointer"
              >
                <span>{t("landing.pricingTier2Cta")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Companion Launch Offer Card — 1 mois d'essai offert + Mise en place incluse */}
          <div className="lg:col-span-5 rounded-3xl bg-white border-2 border-[#C9B8E2]/80 p-7 sm:p-9 shadow-xl shadow-[#7455A4]/5 flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-amber-800 text-xs font-bold">
                <Gift className="w-3.5 h-3.5 text-amber-600" />
                <span>{t("landing.pricingOfferTitle")}</span>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <Gift className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#33283D]">
                      {t("landing.pricingOfferTrialTitle")}
                    </h3>
                    <p className="text-sm text-[#5A4D66] leading-relaxed">
                      {t("landing.pricingOfferTrialDesc")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <Settings2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#33283D]">
                      {t("landing.pricingOfferSetupTitle")}
                    </h3>
                    <p className="text-sm text-[#5A4D66] leading-relaxed">
                      {t("landing.pricingOfferSetupDesc")}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-[#33283D]">
                      {t("landing.pricingOfferSupportTitle")}
                    </h3>
                    <p className="text-sm text-[#5A4D66] leading-relaxed">
                      {t("landing.pricingOfferSupportDesc")}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handlePlanClick(t("landing.pricingTier1Name"))}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold bg-[#F0EAF7] hover:bg-[#E5DAF3] text-[#7455A4] transition-colors cursor-pointer"
            >
              <span>{t("landing.pricingOfferCta")}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
