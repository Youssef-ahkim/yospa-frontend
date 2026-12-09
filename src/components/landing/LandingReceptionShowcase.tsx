"use client";

import Image from "next/image";
import { CheckCircle2, Tablet } from "lucide-react";
import { useLocale } from "@/i18n";

export function LandingReceptionShowcase() {
  const { t } = useLocale();

  const bullets = [
    t("landing.showcaseBullet1"),
    t("landing.showcaseBullet2"),
    t("landing.showcaseBullet3"),
  ];

  return (
    <section className="py-12 lg:py-16 bg-gradient-to-b from-white to-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#EAE4F2] shadow-lg shadow-[#33283D]/5 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Photography Column */}
          <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-[#F0EAF7]/40 ring-1 ring-black/5">
            <Image
              src="/images/landing/spa_tablet_app.jpg"
              alt={t("landing.showcaseTabletAlt")}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1626]/35 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-xs font-semibold text-[#33283D] shadow-md ring-1 ring-black/5">
                <Tablet className="w-3.5 h-3.5 text-[#7455A4] shrink-0" />
                <span>{t("landing.showcaseBadge")}</span>
              </span>
            </div>
          </div>

          {/* Editorial Column */}
          <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 space-y-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
              {t("landing.showcaseEyebrow")}
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#33283D] tracking-tight leading-tight">
              {t("landing.showcaseTitle")}
            </h2>

            <p className="text-sm sm:text-base text-[#5A4D66] leading-relaxed">
              {t("landing.showcaseDesc")}
            </p>

            <ul className="space-y-2.5 pt-1">
              {bullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#33283D] font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#7455A4] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
