"use client";

import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { HeroAuthButton } from "@/components/AuthButtons";
import { HeroProductPreview } from "@/components/landing/HeroProductPreview";
import { useLocale } from "@/i18n";

export function LandingHero() {
  const { t } = useLocale();

  return (
    <section className="pt-10 pb-14 lg:pt-14 lg:pb-20 bg-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 lg:space-y-12">
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.heroBadge")}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#241B2F] leading-[1.08]">
            {t("landing.heroTitle")}{" "}
            <span className="text-[#5C4E70]">{t("landing.heroTitleHighlight")}</span>
          </h1>

          <p className="text-base sm:text-[17px] text-[#4B4257] leading-relaxed max-w-2xl">
            {t("landing.heroSubtitle")}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[15px] font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] transition-colors"
            >
              <span>{t("landing.requestDemo")}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <HeroAuthButton />
          </div>

          <p className="inline-flex items-center gap-2 text-sm font-medium text-[#4B4257] pt-1">
            <ShieldCheck className="w-4 h-4 text-[#7455A4] shrink-0" />
            <span>{t("landing.heroTrustStrip")}</span>
          </p>
        </div>

        {/* Dominant Interactive Product Preview (66%) + Framed Editorial Photo (33%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 flex flex-col">
            <HeroProductPreview />
          </div>

          <figure className="lg:col-span-4 relative rounded-xl bg-[#1E1824] border border-[#EAE4F2] overflow-hidden h-full min-h-[340px]">
            <Image
              src="/images/landing/hero-spa.png"
              alt={t("landing.heroPhotoAlt")}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 34vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent pointer-events-none"
            />
            <figcaption className="absolute inset-x-4 bottom-4 text-sm font-medium text-white leading-snug">
              {t("landing.heroPhotoCaption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
