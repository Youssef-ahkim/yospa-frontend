"use client";

import { useLocale } from "@/i18n";

export function LandingPillars() {
  const { t } = useLocale();

  const pillars = [
    {
      index: "01",
      title: t("landing.pillar1Title"),
      desc: t("landing.pillar1Desc"),
    },
    {
      index: "02",
      title: t("landing.pillar2Title"),
      desc: t("landing.pillar2Desc"),
    },
    {
      index: "03",
      title: t("landing.pillar3Title"),
      desc: t("landing.pillar3Desc"),
    },
    {
      index: "04",
      title: t("landing.pillar4Title"),
      desc: t("landing.pillar4Desc"),
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 border-t border-[#E5E0D8] bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#57534E]">
            {t("landing.pillarsEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
            {t("landing.pillarsTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E5E0D8] bg-white rounded-xl overflow-hidden">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={`p-7 sm:p-9 space-y-3 border-[#E5E0D8] ${
                idx > 0 ? "border-t" : ""
              } ${idx < 2 ? "md:border-t-0" : "md:border-t"} ${
                idx % 2 === 0 ? "md:border-r" : ""
              }`}
            >
              <span className="text-xs font-mono text-[#57534E] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#141413]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
