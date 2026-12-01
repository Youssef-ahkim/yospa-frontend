"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { useLocale } from "@/i18n";

interface LandingFaqAndContactProps {
  selectedPlan: string;
  onSelectPlan: (planName: string) => void;
}

export function LandingFaqAndContact({
  selectedPlan,
  onSelectPlan,
}: LandingFaqAndContactProps) {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const [fullName, setFullName] = useState("");
  const [spaName, setSpaName] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const faqItems = [
    { q: t("landing.faq1Q"), a: t("landing.faq1A") },
    { q: t("landing.faq2Q"), a: t("landing.faq2A") },
    { q: t("landing.faq3Q"), a: t("landing.faq3A") },
    { q: t("landing.faq4Q"), a: t("landing.faq4A") },
    { q: t("landing.faq5Q"), a: t("landing.faq5A") },
    { q: t("landing.faq6Q"), a: t("landing.faq6A") },
  ];

  const planOptions = [
    t("landing.pricingTier1Name"),
    t("landing.pricingTier2Name"),
    t("landing.pricingTier3Name"),
  ];

  const activePlanValue = selectedPlan || planOptions[1];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !spaName.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setSpaName("");
    setCity("");
    setPhone("");
    setEmail("");
    setSubmitted(false);
  };

  return (
    <div className="bg-white border-t border-[#EAE4F2]">
      {/* FAQ Section */}
      <section id="faq" className="py-20 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F0EAF7] text-[#7455A4] text-xs font-bold uppercase tracking-wider">
            {t("landing.faqEyebrow")}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#33283D] tracking-tight">
            {t("landing.faqTitle")}
          </h2>
          <p className="text-base text-[#5A4D66] leading-relaxed max-w-2xl mx-auto">
            {t("landing.faqSubtitle")}
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "bg-[#FAF8FC] border-[#C9B8E2]"
                    : "bg-white border-[#EAE4F2] hover:border-[#C9B8E2]/80"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#33283D]">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7455A4] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-sm text-[#5A4D66] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact / Demo Request Section */}
      <section id="contact" className="pb-20 lg:pb-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-[#EAE4F2] bg-gradient-to-br from-[#33283D] via-[#453459] to-[#5E4387] shadow-2xl shadow-[#33283D]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 text-white flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#F5D796]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t("landing.contactResponseBadge")}</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  {t("landing.contactTitle")}
                </h2>
                <p className="text-sm sm:text-base text-[#E5DAF3] leading-relaxed">
                  {t("landing.contactSubtitle")}
                </p>
              </div>

              <div className="space-y-3.5">
                <a
                  href="https://wa.me/212600000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#C9B8E2]">
                      {t("landing.contactWhatsappLabel")}
                    </p>
                    <p className="text-sm font-bold text-white">
                      {t("landing.contactWhatsappValue")}
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:bonjour@yospa.ma"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 text-[#F5D796] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#C9B8E2]">
                      {t("landing.contactEmailLabel")}
                    </p>
                    <p className="text-sm font-bold text-white">
                      {t("landing.contactEmailValue")}
                    </p>
                  </div>
                </a>

                <a
                  href="tel:+212522000000"
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 text-[#C9B8E2] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#C9B8E2]">
                      {t("landing.contactPhoneLabel")}
                    </p>
                    <p className="text-sm font-bold text-white">
                      {t("landing.contactPhoneValue")}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-10 lg:p-12">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-[#33283D]">
                    {t("landing.contactSuccessTitle")}
                  </h3>
                  <p className="text-sm text-[#5A4D66] max-w-md leading-relaxed">
                    {t("landing.contactSuccessDesc", { name: fullName, spa: spaName })}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E5DAF3] transition-colors cursor-pointer"
                  >
                    {t("landing.contactSendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7455A4]">
                      {t("landing.contactEyebrow")}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-[#33283D]">
                      {t("landing.contactFormTitle")}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="demo-name" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactNameLabel")} *
                      </label>
                      <input
                        id="demo-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t("landing.contactNamePlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="demo-spa" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactSpaLabel")} *
                      </label>
                      <input
                        id="demo-spa"
                        type="text"
                        required
                        value={spaName}
                        onChange={(e) => setSpaName(e.target.value)}
                        placeholder={t("landing.contactSpaPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactPhoneInputLabel")} *
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("landing.contactPhoneInputPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="demo-city" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactCityLabel")}
                      </label>
                      <input
                        id="demo-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={t("landing.contactCityPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="demo-email" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactEmailInputLabel")}
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("landing.contactEmailInputPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="demo-plan" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactPlanLabel")}
                      </label>
                      <select
                        id="demo-plan"
                        value={activePlanValue}
                        onChange={(e) => onSelectPlan(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      >
                        {planOptions.map((plan) => (
                          <option key={plan} value={plan}>
                            {plan}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t("landing.contactSubmit")}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
