"use client";

import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { QuotePlanInterest } from "@/types";
import { BillingCycle, QuoteRequestModal } from "@/components/landing/QuoteRequestModal";
import { useLocale } from "@/i18n";

export function LandingPricing() {
  const { t } = useLocale();
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<QuotePlanInterest>("enterprise");

  const isAnnual = billingCycle === "annual";

  const tiers: {
    id: QuotePlanInterest;
    name: string;
    price: string;
    isCustom: boolean;
    popular: boolean;
    desc: string;
    cta: string;
    features: string[];
  }[] = [
    {
      id: "classic",
      name: t("landing.pricingTier1Name"),
      price: isAnnual ? t("landing.pricingTier1AnnualPrice") : t("landing.pricingTier1Price"),
      isCustom: false,
      popular: true,
      desc: t("landing.pricingTier1Desc"),
      cta: t("landing.pricingTier1Cta"),
      features: [
        t("landing.pricingTier1F1"),
        t("landing.pricingTier1F2"),
        t("landing.pricingTier1F3"),
        t("landing.pricingTier1F4"),
        t("landing.pricingTier1F5"),
      ],
    },
    {
      id: "premium",
      name: t("landing.pricingTier2Name"),
      price: isAnnual ? t("landing.pricingTier2AnnualPrice") : t("landing.pricingTier2Price"),
      isCustom: false,
      popular: false,
      desc: t("landing.pricingTier2Desc"),
      cta: t("landing.pricingTier2Cta"),
      features: [
        t("landing.pricingTier2F1"),
        t("landing.pricingTier2F2"),
        t("landing.pricingTier2F3"),
        t("landing.pricingTier2F4"),
        t("landing.pricingTier2F5"),
        t("landing.pricingTier2F6"),
        t("landing.pricingTier2F7"),
        t("landing.pricingTier2F8"),
      ],
    },
    {
      id: "enterprise",
      name: t("landing.pricingTier3Name"),
      price: t("landing.pricingTier3Price"),
      isCustom: true,
      popular: false,
      desc: t("landing.pricingTier3Desc"),
      cta: t("landing.pricingTier3Cta"),
      features: [
        t("landing.pricingTier3F1"),
        t("landing.pricingTier3F2"),
        t("landing.pricingTier3F3"),
        t("landing.pricingTier3F4"),
        t("landing.pricingTier3F5"),
        t("landing.pricingTier3F6"),
        t("landing.pricingTier3F7"),
        t("landing.pricingTier3F8"),
        t("landing.pricingTier3F9"),
        t("landing.pricingTier3F10"),
      ],
    },
  ];

  const handlePlanClick = (planId: QuotePlanInterest) => {
    setSelectedPlan(planId);
    setQuoteModalOpen(true);
  };

  return (
    <section id="pricing" className="py-20 lg:py-28 bg-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
            {t("landing.pricingEyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#33283D] tracking-tight">
            {t("landing.pricingTitle")}
          </h2>
          <p className="text-base text-[#5A4D66] leading-relaxed">
            {t("landing.pricingSubtitle")}
          </p>

          {/* Accessible Monthly / Annual Billing Toggle */}
          <div className="pt-2 flex justify-center">
            <div
              role="group"
              aria-label={t("quotes.billingCycle")}
              className="inline-flex items-center p-1.5 rounded-2xl bg-white border border-[#EAE4F2] shadow-xs"
            >
              <button
                type="button"
                aria-pressed={!isAnnual}
                onClick={() => setBillingCycle("monthly")}
                className={`px-4 sm:px-5 py-2 min-h-[40px] rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  !isAnnual
                    ? "bg-[#7455A4] text-white shadow-sm"
                    : "text-[#5A4D66] hover:text-[#33283D]"
                }`}
              >
                {t("landing.pricingMonthly")}
              </button>
              <button
                type="button"
                aria-pressed={isAnnual}
                onClick={() => setBillingCycle("annual")}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 min-h-[40px] rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  isAnnual
                    ? "bg-[#7455A4] text-white shadow-sm"
                    : "text-[#5A4D66] hover:text-[#33283D]"
                }`}
              >
                <span>{t("landing.pricingAnnual")}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                    isAnnual
                      ? "bg-white/20 text-[#F5D796]"
                      : "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                  }`}
                >
                  {t("landing.pricingAnnualSavingsBadge")}
                </span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`relative h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all ${
                tier.popular
                  ? "bg-white border-2 border-[#7455A4] shadow-2xl shadow-[#7455A4]/15 lg:-translate-y-2"
                  : "bg-white border border-[#EAE4F2] card-shadow"
              } ${tier.id === "enterprise" ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#7455A4] to-[#5E4387] text-white text-xs font-bold shadow-md whitespace-nowrap">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D796]" />
                  <span>{t("landing.pricingPopularBadge")}</span>
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-[#33283D]">{tier.name}</h3>
                  <p className="text-sm text-[#7A6F86] leading-relaxed">{tier.desc}</p>
                </div>

                <div className="flex items-baseline gap-1.5 pb-5 border-b border-[#F0EAF7]">
                  <span
                    className={`font-extrabold tracking-tight text-[#33283D] tabular-nums ${
                      tier.isCustom ? "text-3xl sm:text-4xl" : "text-4xl"
                    }`}
                  >
                    {tier.price}
                  </span>
                  {!tier.isCustom && (
                    <span className="text-sm font-semibold text-[#7A6F86]">
                      {isAnnual ? t("landing.pricingPerYear") : t("landing.pricingPerMonth")}
                    </span>
                  )}
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#33283D]">
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                          tier.popular
                            ? "bg-[#7455A4] text-white"
                            : "bg-[#F0EAF7] text-[#7455A4]"
                        }`}
                      >
                        <Check className="w-3 h-3" />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => handlePlanClick(tier.id)}
                  className={`w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    tier.popular
                      ? "bg-[#7455A4] hover:bg-[#5E4387] text-white shadow-lg shadow-[#7455A4]/25"
                      : "bg-[#F0EAF7] hover:bg-[#E5DAF3] text-[#7455A4]"
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {quoteModalOpen && (
        <QuoteRequestModal
          key={`${selectedPlan}-${billingCycle}`}
          open={quoteModalOpen}
          onClose={() => setQuoteModalOpen(false)}
          initialPlan={selectedPlan}
          initialBillingCycle={billingCycle}
        />
      )}
    </section>
  );
}
