"use client";

import Image from "next/image";
import { useLocale } from "@/i18n";

export function LandingPillars() {
  const { t } = useLocale();

  const teamBadges = [
    { name: t("landing.previewTeamHammam"), role: t("landing.previewTeamHammamRole") },
    { name: t("landing.previewTeamMassage"), role: t("landing.previewTeamMassageRole") },
    { name: t("landing.previewTeamFacial"), role: t("landing.previewTeamFacialRole") },
    { name: t("landing.previewTeamMenage"), role: t("landing.previewTeamMenageRole") },
  ];

  const showcaseImages = [
    {
      index: "01",
      src: "/images/landing/suite-salon.png",
      alt: t("landing.pillarSalonPhotoAlt"),
      caption: t("landing.showcaseCaption1"),
    },
    {
      index: "02",
      src: "/images/landing/ritual-hammam.png",
      alt: t("landing.pillarTreatmentsPhotoAlt"),
      caption: t("landing.showcaseCaption2"),
    },
  ];

  return (
    <section id="features" className="py-16 lg:py-24 border-t border-[#EAE4F2] bg-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.pillarsEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241B2F]">
            {t("landing.pillarsTitle")}
          </h2>
        </div>

        {/* Balanced 2x2 Grid with Concrete Mini-UI Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 border border-[#EAE4F2] bg-white rounded-xl overflow-hidden">
          {/* 01 Agenda & Cabines */}
          <div className="p-7 sm:p-8 flex flex-col justify-between gap-6 border-b md:border-r border-[#EAE4F2]">
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-semibold text-[#7455A4] tabular-nums">
                01
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#241B2F]">
                {t("landing.pillar1Title")}
              </h3>
              <p className="text-[15px] text-[#4B4257] leading-relaxed">
                {t("landing.pillar1Desc")}
              </p>
            </div>

            <div className="rounded-lg bg-[#FAF8FC] border border-[#EAE4F2] divide-y divide-[#EAE4F2] text-sm">
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="font-medium text-[#241B2F] truncate">
                  {t("landing.pillar1Mini1")}
                </span>
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[#F0EAF7] text-[#5E4387] border border-[#C9B8E2] shrink-0">
                  {t("landing.previewStatusConfirmed")}
                </span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="font-medium text-[#241B2F] truncate">
                  {t("landing.pillar1Mini2")}
                </span>
                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-[#FBF6F0] text-[#8A5A2B] border border-[#E7D8C5] shrink-0">
                  {t("landing.previewStatusPending")}
                </span>
              </div>
            </div>
          </div>

          {/* 02 Équipes Spécialisées */}
          <div className="p-7 sm:p-8 flex flex-col justify-between gap-6 border-b border-[#EAE4F2]">
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-semibold text-[#7455A4] tabular-nums">
                02
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#241B2F]">
                {t("landing.pillar2Title")}
              </h3>
              <p className="text-[15px] text-[#4B4257] leading-relaxed">
                {t("landing.pillar2Desc")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {teamBadges.map((team) => (
                <div
                  key={team.name}
                  className="rounded-lg bg-[#FAF8FC] border border-[#EAE4F2] px-3 py-2 flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#241B2F] truncate">
                    {team.name}
                  </span>
                  <span className="text-[11px] font-medium text-[#5E4387] bg-[#F0EAF7] px-2 py-0.5 rounded-md truncate">
                    {team.role}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 03 Soins & Stock Produits (MAD) */}
          <div className="p-7 sm:p-8 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-[#EAE4F2]">
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-semibold text-[#7455A4] tabular-nums">
                03
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#241B2F]">
                {t("landing.pillar3Title")}
              </h3>
              <p className="text-[15px] text-[#4B4257] leading-relaxed">
                {t("landing.pillar3Desc")}
              </p>
            </div>

            <div className="rounded-lg bg-[#FAF8FC] border border-[#EAE4F2] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-[#241B2F]">
                  {t("landing.pillar3MiniProduct")}
                </p>
                <p className="text-xs text-[#524861] tabular-nums mt-0.5">
                  {t("landing.pillar3MiniPrice")} · {t("landing.pillar3MiniQty")}
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#FBF6F0] text-[#8A5A2B] border border-[#E7D8C5]">
                {t("landing.previewStockLow")}
              </span>
            </div>
          </div>

          {/* 04 Fichier Clients & Caisse */}
          <div className="p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2.5">
              <span className="text-xs font-mono font-semibold text-[#7455A4] tabular-nums">
                04
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-[#241B2F]">
                {t("landing.pillar4Title")}
              </h3>
              <p className="text-[15px] text-[#4B4257] leading-relaxed">
                {t("landing.pillar4Desc")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <div className="rounded-lg bg-[#FAF8FC] border border-[#EAE4F2] px-3.5 py-2.5">
                <p className="text-xs text-[#524861]">{t("landing.pillar4MiniRevenueLabel")}</p>
                <p className="text-base font-semibold text-[#241B2F] mt-0.5">
                  {t("landing.pillar4MiniRevenueValue")}
                </p>
              </div>
              <div className="rounded-lg bg-[#FAF8FC] border border-[#EAE4F2] px-3.5 py-2.5">
                <p className="text-xs text-[#524861]">{t("landing.pillar4MiniVisitsLabel")}</p>
                <p className="text-base font-semibold text-[#7455A4] mt-0.5">
                  {t("landing.pillar4MiniVisitsValue")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated 2-Column Editorial Photography Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {showcaseImages.map((item) => (
            <figure
              key={item.index}
              className="rounded-xl bg-white border border-[#EAE4F2] overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full bg-[#1E1824]">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-[#EAE4F2] flex items-center justify-between text-sm">
                <span className="font-medium text-[#241B2F]">{item.caption}</span>
                <span className="font-mono text-xs text-[#7455A4] tabular-nums">{item.index}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
