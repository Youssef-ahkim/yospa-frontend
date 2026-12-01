"use client";

import { useLocale } from "@/i18n";

export function LandingMetrics() {
  const { t } = useLocale();

  const metrics = [
    {
      value: t("landing.metricsZeroValue"),
      label: t("landing.metricsZeroLabel"),
      desc: t("landing.metricsZeroDesc"),
    },
    {
      value: t("landing.metricsTeamsValue"),
      label: t("landing.metricsTeamsLabel"),
      desc: t("landing.metricsTeamsDesc"),
    },
    {
      value: t("landing.metricsSpeedValue"),
      label: t("landing.metricsSpeedLabel"),
      desc: t("landing.metricsSpeedDesc"),
    },
    {
      value: t("landing.metricsMoroccoValue"),
      label: t("landing.metricsMoroccoLabel"),
      desc: t("landing.metricsMoroccoDesc"),
    },
  ];

  return (
    <section className="py-10 bg-white border-y border-[#EAE4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl bg-[#FAF8FC] border border-[#EAE4F2]/90 p-6 card-shadow"
            >
              <p className="text-3xl sm:text-4xl font-extrabold tracking-tight gradient-text">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-bold text-[#33283D]">{metric.label}</p>
              <p className="mt-1 text-xs text-[#7A6F86] leading-relaxed">{metric.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
