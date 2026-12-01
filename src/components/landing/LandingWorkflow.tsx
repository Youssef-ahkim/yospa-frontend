"use client";

import { useLocale } from "@/i18n";

export function LandingWorkflow() {
  const { t } = useLocale();

  const steps = [
    {
      number: "01",
      title: t("landing.workflowStep1Title"),
      desc: t("landing.workflowStep1Desc"),
    },
    {
      number: "02",
      title: t("landing.workflowStep2Title"),
      desc: t("landing.workflowStep2Desc"),
    },
    {
      number: "03",
      title: t("landing.workflowStep3Title"),
      desc: t("landing.workflowStep3Desc"),
    },
  ];

  return (
    <section id="workflow" className="py-20 lg:py-28 border-t border-[#EAE4F2] bg-[#F0EAF7]/55">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.workflowEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#33283D]">
            {t("landing.workflowTitle")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step) => (
            <div
              key={step.number}
              className="pt-6 border-t border-[#7455A4]/40 space-y-3"
            >
              <span className="text-xs font-mono font-medium text-[#7455A4] tabular-nums">
                {step.number}
              </span>
              <h3 className="text-base font-semibold tracking-tight text-[#33283D]">
                {step.title}
              </h3>
              <p className="text-sm text-[#6E627C] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
