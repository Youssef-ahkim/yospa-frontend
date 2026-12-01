"use client";

import Image from "next/image";
import {
  AlertTriangle,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  Package,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useLocale } from "@/i18n";

export function LandingFeatures() {
  const { t } = useLocale();

  const calendarSlots = [
    {
      label: t("landing.featureCalendarMockSlot1"),
      status: t("landing.previewStatusCompleted"),
      badge: "bg-slate-100 text-slate-700 border-slate-200",
      bar: "bg-amber-500",
    },
    {
      label: t("landing.featureCalendarMockSlot2"),
      status: t("landing.previewStatusConfirmed"),
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      bar: "bg-[#7455A4]",
    },
    {
      label: t("landing.featureCalendarMockSlot3"),
      status: t("landing.previewStatusPending"),
      badge: "bg-amber-50 text-amber-700 border-amber-200",
      bar: "bg-emerald-500",
    },
    {
      label: t("landing.featureCalendarMockSlot4"),
      status: t("landing.previewStatusCancelled"),
      badge: "bg-rose-50 text-rose-700 border-rose-200",
      bar: "bg-rose-400",
    },
  ];

  const stockItems = [
    {
      name: t("landing.featureCatalogProduct1"),
      price: "240 MAD",
      status: t("landing.featureCatalogInStock"),
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    },
    {
      name: t("landing.featureCatalogProduct2"),
      price: "95 MAD",
      status: t("landing.featureCatalogLowStock"),
      badge: "bg-amber-50 text-amber-700 border-amber-200",
    },
    {
      name: t("landing.featureCatalogProduct3"),
      price: "120 MAD",
      status: t("landing.featureCatalogOutOfStock"),
      badge: "bg-rose-50 text-rose-700 border-rose-200",
    },
  ];

  const teamChips = [
    { name: t("landing.previewTeamCoiffure"), count: "5", color: "bg-[#F0EAF7] text-[#7455A4]" },
    { name: t("landing.previewTeamHammam"), count: "4", color: "bg-amber-50 text-amber-700" },
    { name: t("landing.previewTeamMassage"), count: "3", color: "bg-emerald-50 text-emerald-700" },
    { name: t("landing.previewTeamMenage"), count: "2", color: "bg-sky-50 text-sky-700" },
  ];

  return (
    <section id="features" className="py-20 lg:py-28 bg-gradient-to-b from-white to-[#FAF8FC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
            {t("landing.featuresEyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#33283D] tracking-tight">
            {t("landing.featuresTitle")}
          </h2>
          <p className="text-base sm:text-lg text-[#5A4D66] leading-relaxed">
            {t("landing.featuresSubtitle")}
          </p>
        </div>

        {/* 1. Smart Calendar & Reservations (UI Mock Card) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7455A4]">
              <Calendar className="w-4 h-4" />
              <span>{t("landing.featureCalendarEyebrow")}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#33283D] tracking-tight">
              {t("landing.featureReservationsTitle")}
            </h3>
            <p className="text-base text-[#5A4D66] leading-relaxed">
              {t("landing.featureReservationsDesc")}
            </p>
            <ul className="space-y-3 pt-1">
              {[
                t("landing.featureCalendarBullet1"),
                t("landing.featureCalendarBullet2"),
                t("landing.featureCalendarBullet3"),
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#33283D]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-[#EAE4F2] p-5 sm:p-7 shadow-xl shadow-[#7455A4]/5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F0EAF7]">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <p className="text-sm font-bold text-[#33283D]">
                    {t("landing.featureCalendarMockTitle")}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t("landing.featureCalendarMockConflict")}
                </span>
              </div>

              <div className="space-y-3">
                {calendarSlots.map((slot) => (
                  <div
                    key={slot.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#FAF8FC] border border-[#EAE4F2] hover:border-[#C9B8E2] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className={`w-1.5 h-9 rounded-full shrink-0 ${slot.bar}`} />
                      <p className="text-sm font-semibold text-[#33283D] truncate">{slot.label}</p>
                    </div>
                    <span
                      className={`inline-flex items-center self-start sm:self-center px-2.5 py-1 rounded-full text-xs font-semibold border shrink-0 ${slot.badge}`}
                    >
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 2. Multi-Team & Therapist Management (feature-salon.png) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4F2] shadow-xl shadow-[#33283D]/10 aspect-[4/3]">
              <Image
                src="/images/landing/feature-salon.png"
                alt={t("landing.featureTeamsImageAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33283D]/55 via-transparent to-transparent" />
            </div>

            {/* Floating Department Card */}
            <div className="relative -mt-12 mx-4 sm:mx-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#EAE4F2] p-4 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-[#7A6F86]">
                  {t("landing.featureTeamsCardTitle")}
                </p>
                <span className="text-xs font-semibold text-[#7455A4]">
                  {t("landing.featureTeamsCardCount")}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {teamChips.map((chip) => (
                  <div
                    key={chip.name}
                    className={`rounded-xl px-3 py-2 text-xs font-semibold flex items-center justify-between ${chip.color}`}
                  >
                    <span className="truncate">{chip.name}</span>
                    <span className="font-bold ml-1.5">{chip.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7455A4]">
              <Users className="w-4 h-4" />
              <span>{t("landing.featureTeamsEyebrow")}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#33283D] tracking-tight">
              {t("landing.featureTeamsTitle")}
            </h3>
            <p className="text-base text-[#5A4D66] leading-relaxed">
              {t("landing.featureTeamsDesc")}
            </p>
            <ul className="space-y-3 pt-1">
              {[
                t("landing.featureTeamsBullet1"),
                t("landing.featureTeamsBullet2"),
                t("landing.featureTeamsBullet3"),
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#33283D]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Treatment Catalog & Retail Products (feature-care.png) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7455A4]">
              <Package className="w-4 h-4" />
              <span>{t("landing.featureCatalogEyebrow")}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#33283D] tracking-tight">
              {t("landing.featureCatalogTitle")}
            </h3>
            <p className="text-base text-[#5A4D66] leading-relaxed">
              {t("landing.featureCatalogDesc")}
            </p>
            <ul className="space-y-3 pt-1">
              {[
                t("landing.featureCatalogBullet1"),
                t("landing.featureCatalogBullet2"),
                t("landing.featureCatalogBullet3"),
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#33283D]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4F2] shadow-xl shadow-[#33283D]/10 aspect-[4/3]">
              <Image
                src="/images/landing/feature-care.png"
                alt={t("landing.featureCatalogImageAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33283D]/55 via-transparent to-transparent" />
            </div>

            {/* Floating Stock Card */}
            <div className="relative -mt-14 mx-4 sm:mx-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#EAE4F2] p-4 shadow-lg space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A6F86]">
                  {t("landing.featureCatalogCardTitle")}
                </span>
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <div className="divide-y divide-[#F0EAF7]">
                {stockItems.map((item) => (
                  <div key={item.name} className="py-2 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#33283D] truncate">{item.name}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono font-semibold text-[#5A4D66]">{item.price}</span>
                      <span className={`px-2 py-0.5 rounded-full font-semibold border ${item.badge}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4. Client Directory & Financial Reports (feature-hammam.png) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#EAE4F2] shadow-xl shadow-[#33283D]/10 aspect-[4/3]">
              <Image
                src="/images/landing/feature-hammam.png"
                alt={t("landing.featureClientsImageAlt")}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#33283D]/55 via-transparent to-transparent" />
            </div>

            {/* Floating MAD Revenue Breakdown Card */}
            <div className="relative -mt-14 mx-4 sm:mx-6 rounded-2xl bg-white/95 backdrop-blur-xl border border-[#EAE4F2] p-4 sm:p-5 shadow-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#7A6F86]">
                  {t("landing.featureClientsCardTitle")}
                </span>
                <span className="text-sm font-extrabold text-[#33283D]">
                  148 900 <span className="text-xs text-[#7455A4]">MAD</span>
                </span>
              </div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-[#5A4D66]">{t("landing.featureClientsServicesShare")}</span>
                    <span className="font-bold text-[#33283D]">78%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F0EAF7] overflow-hidden">
                    <div className="h-full w-[78%] rounded-full bg-[#7455A4]" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-[#5A4D66]">{t("landing.featureClientsProductsShare")}</span>
                    <span className="font-bold text-[#33283D]">22%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F0EAF7] overflow-hidden">
                    <div className="h-full w-[22%] rounded-full bg-[#C89B54]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7455A4]">
              <BarChart3 className="w-4 h-4" />
              <span>{t("landing.featureClientsEyebrow")}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#33283D] tracking-tight">
              {t("landing.featureClientsTitle")}
            </h3>
            <p className="text-base text-[#5A4D66] leading-relaxed">
              {t("landing.featureClientsDesc")}
            </p>
            <ul className="space-y-3 pt-1">
              {[
                t("landing.featureClientsBullet1"),
                t("landing.featureClientsBullet2"),
                t("landing.featureClientsBullet3"),
              ].map((bullet) => (
                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#33283D]">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
