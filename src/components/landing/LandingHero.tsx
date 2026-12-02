"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { HeroAuthButton } from "@/components/AuthButtons";
import { useLocale } from "@/i18n";

export function LandingHero() {
  const { t } = useLocale();
  const { user } = useAuth();

  const trustItems = [
    t("landing.trustMultiTeam"),
    t("landing.trustCurrency"),
    t("landing.trustBilingual"),
    t("landing.trustSecurity"),
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-[#FDFBF8] to-white pt-12 pb-16 lg:pt-16 lg:pb-24">
      {/* Subtle luxury warm & lilac ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[640px] h-[460px] rounded-full bg-[#C9B8E2]/25 blur-3xl" />
        <div className="absolute top-56 left-1/2 -translate-x-1/2 w-[560px] h-[420px] rounded-full bg-[#E8D5B7]/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Copy */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#33283D] leading-[1.08]">
            {t("landing.heroTitle")}{" "}
            <span className="gradient-text">{t("landing.heroTitleHighlight")}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#5A4D66] leading-relaxed max-w-2xl mx-auto">
            {t("landing.heroSubtitle")}
          </p>

          {/* Centered Single-Line CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1">
            {user ? (
              <HeroAuthButton />
            ) : (
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all whitespace-nowrap"
              >
                <span>{t("landing.requestDemo")}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
            )}
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-semibold text-[#33283D] bg-white hover:bg-[#FAF8FC] border border-[#EAE4F2] shadow-xs transition-all whitespace-nowrap"
            >
              {t("landing.seeFeatures")}
            </a>
          </div>

          {/* Centered Trust Strip */}
          <ul className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs sm:text-sm font-medium text-[#5A4D66]">
            {trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                <CheckCircle2 className="w-4 h-4 text-[#7455A4] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Centered Large Multi-Device Responsive Dashboard Mockup */}
        <div className="mt-10 sm:mt-12 lg:mt-14 max-w-5xl mx-auto relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-x-10 inset-y-8 rounded-full bg-gradient-to-tr from-[#C9B8E2]/35 via-[#F0EAF7]/50 to-[#E8D5B7]/35 blur-3xl pointer-events-none"
          />
          <Image
            src="/images/landing/yospa-responsive-dashboard-mockup.webp"
            alt={t("landing.heroImageAlt")}
            width={1400}
            height={880}
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="relative w-full h-auto object-contain drop-shadow-[0_24px_44px_rgba(51,40,61,0.16)]"
          />
        </div>
      </div>
    </section>
  );
}
