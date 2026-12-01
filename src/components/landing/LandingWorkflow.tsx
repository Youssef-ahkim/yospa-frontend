"use client";

import { CalendarCheck2, SlidersHorizontal, TrendingUp } from "lucide-react";
import { useLocale } from "@/i18n";

export function LandingWorkflow() {
  const { t } = useLocale();

  const steps = [
    {
      number: "01",
      icon: SlidersHorizontal,
      title: t("landing.workflowStep1Title"),
      desc: t("landing.workflowStep1Desc"),
    },
    {
      number: "02",
      icon: CalendarCheck2,
      title: t("landing.workflowStep2Title"),
      desc: t("landing.workflowStep2Desc"),
    },
    {
      number: "03",
      icon: TrendingUp,
      title: t("landing.workflowStep3Title"),
      desc: t("landing.workflowStep3Desc"),
    },
  ];

  return (
    <section id="workflow" className="py-20 lg:py-28 bg-white border-y border-[#EAE4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
            {t("landing.workflowEyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#33283D] tracking-tight">
            {t("landing.workflowTitle")}
          </h2>
          <p className="text-base text-[#5A4D66] leading-relaxed">
            {t("landing.workflowSubtitle")}
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-14 left-[16%] right-[16%] h-px bg-gradient-to-r from-[#C9B8E2] via-[#7455A4]/40 to-[#C9B8E2]"
          />

          {steps.map(({ number, icon: Icon, title, desc }) => (
            <div
              key={number}
              className="relative rounded-3xl bg-[#FAF8FC] border border-[#EAE4F2] p-7 space-y-5 card-shadow card-shadow-hover"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7455A4] to-[#5E4387] text-white flex items-center justify-center shadow-md shadow-[#7455A4]/20">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-3xl font-extrabold text-[#C9B8E2]/90 tracking-tight font-mono">
                  {number}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-bold text-[#33283D] leading-snug">{title}</h3>
                <p className="text-sm text-[#5A4D66] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
