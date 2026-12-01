"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { FooterAuthLink } from "@/components/AuthButtons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";

const COPYRIGHT_YEAR = 2026;

export function LandingContactAndFooter() {
  const { t } = useLocale();
  const [spaName, setSpaName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!spaName.trim() || !city.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setSpaName("");
    setCity("");
    setPhone("");
    setSubmitted(false);
  };

  return (
    <>
      <section id="contact" className="py-20 lg:py-28 border-t border-[#E5E0D8] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#57534E]">
                {t("landing.contactEyebrow")}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141413]">
                {t("landing.contactTitle")}
              </h2>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {t("landing.contactDesc")}
              </p>
              <p className="text-xs text-[#57534E] pt-2 border-t border-[#E5E0D8]">
                {t("landing.contactDirectLine")}
              </p>
            </div>

            {/* Right 3-Field Form */}
            <div className="lg:col-span-7">
              <div className="rounded-xl bg-[#FAF8F5] border border-[#E5E0D8] p-6 sm:p-8">
                {submitted ? (
                  <div className="py-6 space-y-3">
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B2B]">
                      <Check className="w-4 h-4" />
                      <span>{t("landing.contactSuccessTitle")}</span>
                    </div>
                    <p className="text-sm text-[#57534E] leading-relaxed">
                      {t("landing.contactSuccessDesc", { spa: spaName, phone })}
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="pt-2 text-xs font-medium text-[#141413] underline underline-offset-4 hover:text-[#1B3B2B] cursor-pointer"
                    >
                      {t("landing.contactSendAnother")}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-spa" className="block text-xs font-medium text-[#141413]">
                        {t("landing.contactSpaLabel")}
                      </label>
                      <input
                        id="contact-spa"
                        type="text"
                        required
                        value={spaName}
                        onChange={(e) => setSpaName(e.target.value)}
                        placeholder={t("landing.contactSpaPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm text-[#141413] placeholder-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label htmlFor="contact-city" className="block text-xs font-medium text-[#141413]">
                          {t("landing.contactCityLabel")}
                        </label>
                        <input
                          id="contact-city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder={t("landing.contactCityPlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm text-[#141413] placeholder-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="contact-phone" className="block text-xs font-medium text-[#141413]">
                          {t("landing.contactPhoneLabel")}
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t("landing.contactPhonePlaceholder")}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5E0D8] bg-white text-sm text-[#141413] placeholder-[#A8A29E] focus:border-[#1B3B2B] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2.5 rounded-lg text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142D20] transition-colors cursor-pointer"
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

      {/* Single-Row Minimal Footer */}
      <footer className="border-t border-[#E5E0D8] bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm">
            <span className="font-semibold tracking-tight text-[#141413]">YoSpa.ma</span>
            <span aria-hidden="true" className="text-[#E5E0D8]">
              /
            </span>
            <span className="text-xs text-[#57534E]">
              {t("landing.footerCopyright", { year: COPYRIGHT_YEAR })}
            </span>
          </div>

          <div className="flex items-center gap-5">
            <FooterAuthLink />
            <LanguageSwitcher variant="editorial" />
          </div>
        </div>
      </footer>
    </>
  );
}
