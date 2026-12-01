"use client";

import { Check } from "lucide-react";
import { useLocale } from "@/i18n";

export function LandingPricing() {
  const { t } = useLocale();

  const tiers = [
    {
      id: "essentiel",
      name: t("landing.pricingTier1Name"),
      price: t("landing.pricingTier1Price"),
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

  return (
    <section id="pricing" className="py-20 lg:py-28 border-t border-[#E5E0D8] bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#57534E]">
            {t("landing.pricingEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
            {t("landing.pricingTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-xl bg-white p-7 flex flex-col justify-between ${
                tier.highlighted
                  ? "border-[1.5px] border-[#1B3B2B]"
                  : "border border-[#E5E0D8]"
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-[#141413]">{tier.name}</h3>
                  <p className="text-sm text-[#57534E]">{tier.desc}</p>
                </div>

                <div className="pb-5 border-b border-[#E5E0D8] flex items-baseline gap-1.5 tabular-nums">
                  <span className="text-3xl font-semibold tracking-tight text-[#141413]">
                    {tier.price}
                  </span>
                  {!tier.isCustom && (
                    <span className="text-xs text-[#57534E]">
                      {t("landing.pricingPerMonth")}
                    </span>
                  )}
                </div>

                <ul className="space-y-2.5">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#141413]">
                      <Check className="w-4 h-4 text-[#1B3B2B] mt-0.5 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a
                  href="#contact"
                  className={`w-full inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    tier.highlighted
                      ? "bg-[#1B3B2B] hover:bg-[#142D20] text-white"
                      : "bg-[#FAF8F5] hover:bg-[#F4F0EA] text-[#141413] border border-[#E5E0D8]"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
