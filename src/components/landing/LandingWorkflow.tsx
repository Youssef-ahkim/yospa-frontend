"use client";

import Image from "next/image";
import { BarChart3, CalendarCheck2, SlidersHorizontal } from "lucide-react";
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
      icon: BarChart3,
      title: t("landing.workflowStep3Title"),
      desc: t("landing.workflowStep3Desc"),
    },
  ];

  return (
    <section id="workflow" className="py-16 lg:py-24 border-t border-[#EAE4F2] bg-[#F0EAF7]/55">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.workflowEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241B2F]">
            {t("landing.workflowTitle")}
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Horizontal connecting line on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-px bg-[#C9B8E2]"
          />

          {steps.map(({ number, icon: Icon, title, desc }) => (
            <div
              key={number}
              className="relative rounded-xl bg-white border border-[#EAE4F2] p-6 sm:p-7 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-[#F0EAF7] border border-[#C9B8E2]/80 text-[#7455A4] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#FAF8FC] border border-[#EAE4F2] text-xs font-mono font-semibold text-[#5E4387] tabular-nums">
                  {number}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-base sm:text-lg font-semibold tracking-tight text-[#241B2F]">
                  {title}
                </h3>
                <p className="text-[15px] text-[#4B4257] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Wide Landscape Editorial Banner */}
        <figure className="relative rounded-xl bg-[#1E1824] border border-[#EAE4F2] overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
          <Image
            src="/images/landing/hero-spa.png"
            alt={t("landing.heroPhotoAlt")}
            fill
            sizes="(max-width: 1280px) 100vw, 1216px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"
          />
          <figcaption className="absolute inset-x-5 bottom-4 sm:inset-x-6 sm:bottom-5 text-sm sm:text-base font-medium text-white">
            {t("landing.heroPhotoCaption")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
