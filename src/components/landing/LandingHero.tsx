"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HeroAuthButton } from "@/components/AuthButtons";
import { HeroProductPreview } from "@/components/landing/HeroProductPreview";
import { useLocale } from "@/i18n";

export function LandingHero() {
  const { t } = useLocale();

  return (
    <section className="pt-14 pb-20 lg:pt-20 lg:pb-28 bg-[#FAF8FC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-16">
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.heroBadge")}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight text-[#33283D] leading-[1.08]">
            {t("landing.heroTitle")}{" "}
            <span className="text-[#7A6F86]">{t("landing.heroTitleHighlight")}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#6E627C] leading-relaxed max-w-2xl">
            {t("landing.heroSubtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white bg-[#7455A4] hover:bg-[#5E4387] transition-colors"
            >
              <span>{t("landing.requestDemo")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <HeroAuthButton />
          </div>
        </div>

        {/* Side-by-Side Product Preview + Framed Architectural Spa Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <HeroProductPreview />
          </div>

          <figure className="lg:col-span-5 relative rounded-xl bg-[#1E1824] border border-[#EAE4F2] overflow-hidden h-full min-h-[360px]">
            <Image
              src="/images/landing/hero-spa.png"
              alt={t("landing.heroPhotoAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"
            />
            <figcaption className="absolute inset-x-4 bottom-4 text-xs sm:text-sm font-medium text-white leading-snug">
              {t("landing.heroPhotoCaption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
