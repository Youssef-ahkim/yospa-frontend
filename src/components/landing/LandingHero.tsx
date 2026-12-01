"use client";

import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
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

  const upcomingAppointments = [
    {
      time: "10:30",
      service: t("landing.previewAppt1Service"),
      client: t("landing.previewAppt1Client"),
      status: t("landing.previewStatusConfirmed"),
      statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    },
    {
      time: "11:15",
      service: t("landing.previewAppt2Service"),
      client: t("landing.previewAppt2Client"),
      status: t("landing.previewStatusConfirmed"),
      statusClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    },
    {
      time: "14:00",
      service: t("landing.previewAppt3Service"),
      client: t("landing.previewAppt3Client"),
      status: t("landing.previewStatusPending"),
      statusClass: "bg-amber-50 text-amber-700 border-amber-200/80",
    },
  ];

  const activeTeams = [
    { name: t("landing.previewTeamHammam"), dot: "bg-amber-500" },
    { name: t("landing.previewTeamCoiffure"), dot: "bg-[#7455A4]" },
    { name: t("landing.previewTeamMassage"), dot: "bg-emerald-500" },
    { name: t("landing.previewTeamMenage"), dot: "bg-sky-500" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8FC] via-[#FDFBF8] to-white pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Subtle luxury warm & lilac ambient glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#C9B8E2]/25 blur-3xl" />
        <div className="absolute top-24 -right-24 w-[460px] h-[460px] rounded-full bg-[#E8D5B7]/30 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0EAF7] border border-[#C9B8E2]/70 text-[#7455A4] text-xs font-semibold tracking-wide shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C89B54]" />
              <span>{t("landing.heroBadge")}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#33283D] leading-[1.08]">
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

          {/* Right Visual Composition: Editorial Spa Photo + Live UI Preview Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4F2] shadow-2xl shadow-[#33283D]/10 bg-[#33283D] aspect-[4/3]">
              <Image
                src="/images/landing/hero-spa.png"
                alt={t("landing.heroImageAlt")}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33283D]/70 via-[#33283D]/15 to-transparent" />

              {/* Top Floating Status Pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-white/60 text-xs font-semibold text-[#33283D] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t("landing.previewLiveBadge")}</span>
              </div>
            </div>

            {/* Overlapping Interactive Product Preview Card */}
            <div className="relative -mt-16 sm:-mt-24 mx-2 sm:mx-5 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#EAE4F2] p-4 sm:p-5 shadow-xl shadow-[#33283D]/10 space-y-4">
              {/* Top KPI Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#FAF8FC] border border-[#EAE4F2] p-3">
                  <div className="flex items-center justify-between text-xs font-medium text-[#7A6F86]">
                    <span>{t("landing.previewRevenueLabel")}</span>
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <p className="mt-1 text-lg sm:text-xl font-extrabold text-[#33283D] tracking-tight">
                    12 450 <span className="text-xs font-bold text-[#7455A4]">MAD</span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF8FC] border border-[#EAE4F2] p-3">
                  <div className="flex items-center justify-between text-xs font-medium text-[#7A6F86]">
                    <span>{t("landing.previewBookingsLabel")}</span>
                    <Calendar className="w-3.5 h-3.5 text-[#7455A4]" />
                  </div>
                  <div className="mt-1 flex items-baseline gap-2">
                    <p className="text-lg sm:text-xl font-extrabold text-[#33283D]">18</p>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-md">
                      <ShieldCheck className="w-3 h-3" />
                      0
                    </span>
                  </div>
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A6F86]">
                  {t("landing.previewUpcomingTitle")}
                </p>
                <div className="divide-y divide-[#F0EAF7] rounded-xl border border-[#EAE4F2] bg-white overflow-hidden">
                  {upcomingAppointments.map((appt) => (
                    <div
                      key={appt.time}
                      className="flex items-center justify-between gap-2 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#7455A4] bg-[#F0EAF7] px-2 py-0.5 rounded-md shrink-0">
                          <Clock className="w-3 h-3" />
                          {appt.time}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#33283D] truncate">{appt.service}</p>
                          <p className="text-[11px] text-[#7A6F86] truncate">{appt.client}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border shrink-0 ${appt.statusClass}`}
                      >
                        {appt.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Active Team Pills */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7A6F86]">
                  <Users className="w-3.5 h-3.5 text-[#7455A4]" />
                  {t("landing.previewTeamsLabel")}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeTeams.map((team) => (
                    <span
                      key={team.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FAF8FC] border border-[#EAE4F2] text-[11px] font-medium text-[#33283D]"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${team.dot}`} />
                      {team.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
