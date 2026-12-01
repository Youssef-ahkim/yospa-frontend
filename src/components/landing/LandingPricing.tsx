"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/i18n";

export type PlanId = "essentiel" | "pro" | "multispa";

interface LandingPricingProps {
  onSelectPlan: (plan: PlanId) => void;
}

export function LandingPricing({ onSelectPlan }: LandingPricingProps) {
  const { t } = useLocale();

  const tiers: {
    id: PlanId;
    name: string;
    price: string;
    billingLine: string;
    isCustom: boolean;
    highlighted: boolean;
    desc: string;
    cta: string;
    features: string[];
  }[] = [
    {
      id: "essentiel",
      name: t("landing.pricingTier1Name"),
      price: t("landing.pricingTier1Price"),
      billingLine: t("landing.pricingBillingNote"),
      isCustom: false,
      highlighted: false,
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
      id: "pro",
      name: t("landing.pricingTier2Name"),
      price: t("landing.pricingTier2Price"),
      billingLine: t("landing.pricingBillingNote"),
      isCustom: false,
      highlighted: true,
      desc: t("landing.pricingTier2Desc"),
      cta: t("landing.pricingTier2Cta"),
      features: [
        t("landing.pricingTier2F1"),
        t("landing.pricingTier2F2"),
        t("landing.pricingTier2F3"),
        t("landing.pricingTier2F4"),
        t("landing.pricingTier2F5"),
      ],
    },
    {
      id: "multispa",
      name: t("landing.pricingTier3Name"),
      price: t("landing.pricingTier3Price"),
      billingLine: t("landing.pricingTier3Billing"),
      isCustom: true,
      highlighted: false,
      desc: t("landing.pricingTier3Desc"),
      cta: t("landing.pricingTier3Cta"),
      features: [
        t("landing.pricingTier3F1"),
        t("landing.pricingTier3F2"),
        t("landing.pricingTier3F3"),
        t("landing.pricingTier3F4"),
      ],
    },
  ];

  const handleChoosePlan = (planId: PlanId) => {
    onSelectPlan(planId);
    const demoEl = document.getElementById("demo");
    if (demoEl) {
      demoEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pricing" className="py-16 lg:py-24 border-t border-[#EAE4F2] bg-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.pricingEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241B2F]">
            {t("landing.pricingTitle")}
          </h2>
          <p className="text-[15px] text-[#4B4257]">{t("landing.pricingBillingNote")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-xl bg-white p-7 sm:p-8 flex flex-col justify-between ${
                tier.highlighted
                  ? "border-2 border-[#7455A4] bg-white"
                  : "border border-[#EAE4F2]"
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#241B2F]">{tier.name}</h3>
                    {tier.highlighted && (
                      <span className="px-2.5 py-1 rounded-md bg-[#F0EAF7] border border-[#C9B8E2] text-xs font-semibold text-[#5E4387]">
                        {t("landing.pricingRecommended")}
                      </span>
                    )}
                  </div>
                  <p className="text-[15px] text-[#4B4257] leading-relaxed">{tier.desc}</p>
                </div>

                <div className="pb-5 border-b border-[#EAE4F2] space-y-1 tabular-nums">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#241B2F]">
                      {tier.price}
                    </span>
                    {!tier.isCustom && (
                      <span className="text-sm font-medium text-[#524861]">
                        {t("landing.pricingPerMonth")}
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#524861]">{tier.billingLine}</p>
                </div>

                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[15px] text-[#241B2F] leading-snug"
                    >
                      <Check className="w-4 h-4 text-[#7455A4] mt-1 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => handleChoosePlan(tier.id)}
                  className={`w-full inline-flex items-center justify-center px-5 py-3 rounded-lg text-[15px] font-semibold transition-colors cursor-pointer ${
                    tier.highlighted
                      ? "bg-[#7455A4] hover:bg-[#5E4387] text-white"
                      : "bg-[#FAF8FC] hover:bg-[#F0EAF7] text-[#241B2F] border border-[#EAE4F2]"
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
