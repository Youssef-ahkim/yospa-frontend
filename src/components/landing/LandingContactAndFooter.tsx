"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Mail, MessageCircle, X } from "lucide-react";
import { FooterAuthLink } from "@/components/AuthButtons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { PlanId } from "@/components/landing/LandingPricing";
import { useLocale } from "@/i18n";

const COPYRIGHT_YEAR = 2026;

interface LandingContactAndFooterProps {
  selectedPlan: PlanId;
  onSelectPlan: (plan: PlanId) => void;
}

export function LandingContactAndFooter({
  selectedPlan,
  onSelectPlan,
}: LandingContactAndFooterProps) {
  const { t } = useLocale();
  const [spaName, setSpaName] = useState("");
  const [city, setCity] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [legalModal, setLegalModal] = useState<"legal" | "privacy" | null>(null);

  const planLabels: Record<PlanId, string> = {
    essentiel: `${t("landing.pricingTier1Name")} — ${t("landing.pricingTier1Price")} ${t("landing.pricingPerMonth")}`,
    pro: `${t("landing.pricingTier2Name")} — ${t("landing.pricingTier2Price")} ${t("landing.pricingPerMonth")}`,
    multispa: `${t("landing.pricingTier3Name")} — ${t("landing.pricingTier3Price")}`,
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!spaName.trim() || !city.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSpaName("");
    setCity("");
    setEmail("");
    setPhone("");
    setSubmitted(false);
  };

  return (
    <>
      {/* Demo Request Section */}
      <section id="demo" className="py-16 lg:py-24 border-t border-[#EAE4F2] bg-[#FAF8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Copy & Direct WhatsApp */}
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
                {t("landing.contactEyebrow")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241B2F]">
                {t("landing.contactTitle")}
              </h2>
              <p className="text-[15px] sm:text-base text-[#4B4257] leading-relaxed">
                {t("landing.contactDesc")}
              </p>

              <div className="pt-2 space-y-3">
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg text-[15px] font-semibold text-[#241B2F] bg-white hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25855A]" />
                  <span>{t("landing.contactWhatsappCta")}</span>
                </a>
                <p className="flex items-center gap-2 text-sm text-[#524861]">
                  <Mail className="w-4 h-4 text-[#7455A4]" />
                  <a href="mailto:contact@yospa.ma" className="hover:text-[#241B2F] transition-colors">
                    {t("landing.contactEmailNote")}
                  </a>
                </p>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-white border border-[#EAE4F2] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 space-y-3">
                    <div className="inline-flex items-center gap-2 text-base font-semibold text-[#7455A4]">
                      <Check className="w-5 h-5" />
                      <span>{t("landing.contactSuccessTitle")}</span>
                    </div>
                    <p className="text-[15px] text-[#4B4257] leading-relaxed">
                      {t("landing.contactSuccessDesc", {
                        spa: spaName,
                        phone,
                        plan: planLabels[selectedPlan],
                      })}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="pt-2 text-sm font-semibold text-[#241B2F] underline underline-offset-4 hover:text-[#7455A4] cursor-pointer"
                    >
                      {t("landing.contactSendAnother")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-spa"
                          className="block text-sm font-medium text-[#241B2F]"
                        >
                          {t("landing.contactSpaLabel")}
                        </label>
                        <input
                          id="demo-spa"
                          type="text"
                          required
                          value={spaName}
                          onChange={(e) => setSpaName(e.target.value)}
                          placeholder={t("landing.contactSpaPlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] text-[15px] text-[#241B2F] placeholder-[#8A7F96] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-city"
                          className="block text-sm font-medium text-[#241B2F]"
                        >
                          {t("landing.contactCityLabel")}
                        </label>
                        <input
                          id="demo-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder={t("landing.contactCityPlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] text-[15px] text-[#241B2F] placeholder-[#8A7F96] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-email"
                          className="block text-sm font-medium text-[#241B2F]"
                        >
                          {t("landing.contactEmailLabel")}
                        </label>
                        <input
                          id="demo-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={t("landing.contactEmailPlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] text-[15px] text-[#241B2F] placeholder-[#8A7F96] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="demo-phone"
                          className="block text-sm font-medium text-[#241B2F]"
                        >
                          {t("landing.contactPhoneLabel")}
                        </label>
                        <input
                          id="demo-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t("landing.contactPhonePlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] text-[15px] text-[#241B2F] placeholder-[#8A7F96] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="demo-plan"
                        className="block text-sm font-medium text-[#241B2F]"
                      >
                        {t("landing.contactPlanLabel")}
                      </label>
                      <select
                        id="demo-plan"
                        value={selectedPlan}
                        onChange={(e) => onSelectPlan(e.target.value as PlanId)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] text-[15px] text-[#241B2F] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      >
                        <option value="essentiel">{planLabels.essentiel}</option>
                        <option value="pro">{planLabels.pro}</option>
                        <option value="multispa">{planLabels.multispa}</option>
                      </select>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-lg text-[15px] font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] transition-colors cursor-pointer"
                      >
                        {t("landing.contactSubmit")}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Production Footer */}
      <footer className="border-t border-[#EAE4F2] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
            {/* Brand & Tagline */}
            <div className="lg:col-span-4 space-y-3">
              <Link href="/" className="inline-flex items-center">
                <Image
                  src="/logo.png"
                  alt="YoSpa"
                  height={48}
                  width={Math.round((48 * 1672) / 941)}
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="text-[15px] text-[#4B4257] leading-relaxed max-w-sm">
                {t("landing.footerTagline")}
              </p>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#241B2F]">
                {t("landing.footerColNav")}
              </p>
              <ul className="space-y-2 text-sm text-[#4B4257]">
                <li>
                  <a href="#features" className="hover:text-[#241B2F] transition-colors">
                    {t("landing.navFeatures")}
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[#241B2F] transition-colors">
                    {t("landing.navWorkflow")}
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-[#241B2F] transition-colors">
                    {t("landing.navPricing")}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#241B2F] transition-colors">
                    {t("landing.navFaq")}
                  </a>
                </li>
                <li>
                  <FooterAuthLink />
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#241B2F]">
                {t("landing.footerColContact")}
              </p>
              <ul className="space-y-2 text-sm text-[#4B4257]">
                <li>
                  <a href="mailto:contact@yospa.ma" className="hover:text-[#241B2F] transition-colors">
                    contact@yospa.ma
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/212600000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#241B2F] transition-colors"
                  >
                    {t("landing.contactWhatsappCta")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal & Language */}
            <div className="lg:col-span-2 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#241B2F]">
                {t("landing.footerColLegal")}
              </p>
              <ul className="space-y-2 text-sm text-[#4B4257]">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("legal")}
                    className="hover:text-[#241B2F] transition-colors cursor-pointer"
                  >
                    {t("landing.footerLegalNotice")}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal("privacy")}
                    className="hover:text-[#241B2F] transition-colors cursor-pointer"
                  >
                    {t("landing.footerPrivacy")}
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#EAE4F2] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#524861]">
              {t("landing.footerCopyright", { year: COPYRIGHT_YEAR })}
            </p>
            <LanguageSwitcher />
          </div>
        </div>
      </footer>

      {/* Accessible Legal / Privacy Info Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white border border-[#EAE4F2] p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id="legal-modal-title" className="text-lg font-semibold text-[#241B2F]">
                {legalModal === "legal"
                  ? t("landing.footerLegalTitle")
                  : t("landing.footerPrivacyTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t("landing.footerClose")}
                className="p-1.5 rounded-lg text-[#524861] hover:bg-[#F0EAF7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[15px] text-[#4B4257] leading-relaxed">
              {legalModal === "legal"
                ? t("landing.footerLegalBody")
                : t("landing.footerPrivacyBody")}
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] cursor-pointer"
              >
                {t("landing.footerClose")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
