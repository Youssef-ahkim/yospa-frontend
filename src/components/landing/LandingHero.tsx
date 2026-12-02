"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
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
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-[#FDFBF8] to-white pt-10 pb-16 lg:pt-16 lg:pb-24">
      {/* Subtle luxury warm & lilac ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#C9B8E2]/25 blur-3xl" />
        <div className="absolute top-20 -right-24 w-[480px] h-[480px] rounded-full bg-[#E8D5B7]/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0EAF7] border border-[#C9B8E2]/70 text-[#7455A4] text-xs font-semibold tracking-wide shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B54]" />
              <span>{t("landing.heroBadge")}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight text-[#33283D] leading-[1.08]">
              {t("landing.heroTitle")}{" "}
              <span className="gradient-text">{t("landing.heroTitleHighlight")}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5A4D66] leading-relaxed max-w-xl">
              {t("landing.heroSubtitle")}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              {user ? (
                <HeroAuthButton />
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all"
                >
                  {t("landing.requestDemo")}
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-[#33283D] bg-white hover:bg-[#FAF8FC] border border-[#EAE4F2] shadow-xs transition-all"
              >
                {t("landing.seeFeatures")}
              </a>
            </div>

            {/* Trust Strip */}
            <div className="pt-3 border-t border-[#EAE4F2]/80">
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm font-medium text-[#5A4D66]">
                {trustItems.map((item) => (
                  <li key={item} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#7455A4] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Visual Composition: Multi-Device Responsive Dashboard Mockup */}
          <div className="lg:col-span-7 relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute inset-x-8 inset-y-8 rounded-full bg-gradient-to-tr from-[#C9B8E2]/35 via-[#F0EAF7]/50 to-[#E8D5B7]/35 blur-3xl pointer-events-none"
            />
            <Image
              src="/images/landing/yospa-responsive-dashboard-mockup.webp"
              alt={t("landing.heroImageAlt")}
              width={1400}
              height={880}
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="relative w-full h-auto object-contain drop-shadow-[0_24px_40px_rgba(51,40,61,0.16)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
