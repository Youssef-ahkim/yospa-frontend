"use client";

import Image from "next/image";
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

  const showcaseImages = [
    {
      index: "02",
      src: "/images/landing/pillar-salon.png",
      alt: t("landing.pillarSalonPhotoAlt"),
      caption: t("landing.pillar2Title"),
    },
    {
      index: "03",
      src: "/images/landing/pillar-treatments.png",
      alt: t("landing.pillarTreatmentsPhotoAlt"),
      caption: t("landing.pillar3Title"),
    },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 border-t border-[#EAE4F2] bg-[#FAF8FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.pillarsEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#33283D]">
            {t("landing.pillarsTitle")}
          </h2>
        </div>

        {/* Uniform 2x2 Architectural Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#EAE4F2] bg-white rounded-xl overflow-hidden">
          {pillars.map((pillar, idx) => (
            <div
              key={pillar.index}
              className={`p-7 sm:p-9 space-y-3 border-[#EAE4F2] ${
                idx > 0 ? "border-t" : ""
              } ${idx < 2 ? "md:border-t-0" : "md:border-t"} ${
                idx % 2 === 0 ? "md:border-r" : ""
              }`}
            >
              <span className="text-xs font-mono font-medium text-[#9275BC] tabular-nums">
                {pillar.index}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#33283D]">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#6E627C] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Dedicated 2-Column Editorial Photography Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {showcaseImages.map((item) => (
            <figure
              key={item.index}
              className="rounded-xl bg-white border border-[#EAE4F2] overflow-hidden"
            >
              <div className="relative aspect-[16/9] w-full bg-[#F0EAF7]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-[#EAE4F2] flex items-center justify-between text-xs">
                <span className="font-medium text-[#33283D]">{item.caption}</span>
                <span className="font-mono text-[#9275BC] tabular-nums">{item.index}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
