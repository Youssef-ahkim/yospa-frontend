"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Info, Mail, MessageCircle, Send } from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import { QuotePlanInterest } from "@/types";
import { BillingCycle } from "@/components/landing/QuoteRequestModal";
import { Spinner } from "@/components/ui/Spinner";
import { useLocale } from "@/i18n";

export function LandingFaqAndContact() {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const [fullName, setFullName] = useState("");
  const [spaName, setSpaName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [planInterest, setPlanInterest] = useState<QuotePlanInterest>("premium");
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyRequested, setAlreadyRequested] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  const faqItems = [
    { q: t("landing.faq1Q"), a: t("landing.faq1A") },
    { q: t("landing.faq2Q"), a: t("landing.faq2A") },
    { q: t("landing.faq3Q"), a: t("landing.faq3A") },
    { q: t("landing.faq4Q"), a: t("landing.faq4A") },
    { q: t("landing.faq5Q"), a: t("landing.faq5A") },
    { q: t("landing.faq6Q"), a: t("landing.faq6A") },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !spaName.trim() || !email.trim() || !phone.trim()) return;

    setSubmitting(true);
    setError(null);
    setAlreadyRequested(false);
    setFieldErrors({});

    const billingMessage =
      planInterest !== "enterprise"
        ? `[${t("quotes.billingCycle")}: ${
            billingCycle === "annual" ? t("landing.pricingAnnual") : t("landing.pricingMonthly")
          }]`
        : null;

    try {
      await apiFetch("/quote-requests", {
        method: "POST",
        skipUnauthorizedHandler: true,
        body: JSON.stringify({
          full_name: fullName.trim(),
          spa_name: spaName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          city: city.trim() || null,
          plan_interest: planInterest,
          message: billingMessage,
          website,
        }),
      });
      setSubmitted(true);
    } catch (err: unknown) {
      if (err instanceof ApiError) {
        if (err.status === 409) {
          setAlreadyRequested(true);
        } else if (err.status === 422 && err.errors) {
          setFieldErrors(err.errors);
        } else if (err.status === 429) {
          setError(t("quotes.rateLimitError"));
        } else {
          setError(err.message || t("quotes.genericError"));
        }
      } else {
        setError(t("quotes.genericError"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setSpaName("");
    setEmail("");
    setPhone("");
    setCity("");
    setPlanInterest("premium");
    setWebsite("");
    setError(null);
    setAlreadyRequested(false);
    setFieldErrors({});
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
      <section id="contact" className="pb-20 lg:pb-28 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl overflow-hidden border border-[#EAE4F2] bg-gradient-to-br from-[#33283D] via-[#453459] to-[#5E4387] shadow-2xl shadow-[#33283D]/15">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 p-7 sm:p-10 text-white flex flex-col justify-between gap-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
                  {t("landing.contactTitle")}
                </h2>
                <p className="text-sm text-[#E5DAF3] leading-relaxed">
                  {t("landing.contactSubtitle")}
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href="https://wa.me/212787724597"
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
                  href="mailto:contact@yospa.ma"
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
              </div>
            </div>

            {/* Right Interactive Form Column */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-10">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#33283D]">
                    {t("landing.contactSuccessTitle")}
                  </h3>
                  <p className="text-sm text-[#5A4D66] max-w-sm leading-relaxed">
                    {t("landing.contactSuccessDesc", { name: fullName, spa: spaName })}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-1 inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E5DAF3] transition-colors cursor-pointer"
                  >
                    {t("landing.contactSendAnother")}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-xl font-bold text-[#33283D]">
                    {t("landing.contactFormTitle")}
                  </h3>

                  {alreadyRequested && (
                    <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium leading-relaxed">
                      <Info className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                      <span>{t("quotes.alreadyRequested")}</span>
                    </div>
                  )}

                  {error && (
                    <div className="flex items-start gap-2.5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  {/* Honeypot field */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="demo-website">Website</label>
                    <input
                      id="demo-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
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
                        maxLength={120}
                        disabled={submitting}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t("landing.contactNamePlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                      {fieldErrors.full_name?.[0] && (
                        <p className="text-xs text-rose-600">{fieldErrors.full_name[0]}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="demo-spa" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactSpaLabel")} *
                      </label>
                      <input
                        id="demo-spa"
                        type="text"
                        required
                        maxLength={150}
                        disabled={submitting}
                        value={spaName}
                        onChange={(e) => setSpaName(e.target.value)}
                        placeholder={t("landing.contactSpaPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                      {fieldErrors.spa_name?.[0] && (
                        <p className="text-xs text-rose-600">{fieldErrors.spa_name[0]}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="demo-email" className="block text-xs font-semibold text-[#33283D]">
                        {t("quotes.email")} *
                      </label>
                      <input
                        id="demo-email"
                        type="email"
                        required
                        maxLength={150}
                        disabled={submitting}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t("quotes.emailPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                      {fieldErrors.email?.[0] && (
                        <p className="text-xs text-rose-600">{fieldErrors.email[0]}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#33283D]">
                        {t("landing.contactPhoneInputLabel")} *
                      </label>
                      <input
                        id="demo-phone"
                        type="tel"
                        required
                        minLength={8}
                        maxLength={25}
                        disabled={submitting}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t("landing.contactPhoneInputPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                      {fieldErrors.phone?.[0] && (
                        <p className="text-xs text-rose-600">{fieldErrors.phone[0]}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="demo-city" className="block text-xs font-semibold text-[#33283D]">
                        {t("quotes.city")}
                      </label>
                      <input
                        id="demo-city"
                        type="text"
                        maxLength={100}
                        disabled={submitting}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={t("quotes.cityPlaceholder")}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label htmlFor="demo-plan" className="block text-xs font-semibold text-[#33283D]">
                          {t("quotes.planInterest")}
                        </label>
                        {planInterest !== "enterprise" && (
                          <div
                            role="group"
                            aria-label={t("quotes.billingCycle")}
                            className="inline-flex items-center rounded-lg border border-[#EAE4F2] bg-[#FAF8FC] p-0.5 text-[11px] font-semibold"
                          >
                            <button
                              type="button"
                              aria-pressed={billingCycle === "monthly"}
                              onClick={() => setBillingCycle("monthly")}
                              disabled={submitting}
                              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                                billingCycle === "monthly"
                                  ? "bg-[#7455A4] text-white"
                                  : "text-[#5A4D66] hover:text-[#33283D]"
                              }`}
                            >
                              {t("landing.pricingMonthly")}
                            </button>
                            <button
                              type="button"
                              aria-pressed={billingCycle === "annual"}
                              onClick={() => setBillingCycle("annual")}
                              disabled={submitting}
                              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                                billingCycle === "annual"
                                  ? "bg-[#7455A4] text-white"
                                  : "text-[#5A4D66] hover:text-[#33283D]"
                              }`}
                            >
                              {t("landing.pricingAnnual")}
                            </button>
                          </div>
                        )}
                      </div>
                      <select
                        id="demo-plan"
                        disabled={submitting}
                        value={planInterest}
                        onChange={(e) => setPlanInterest(e.target.value as QuotePlanInterest)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm font-medium text-[#33283D] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                      >
                        <option value="classic">
                          {billingCycle === "annual"
                            ? t("quotes.plansAnnual.classic")
                            : t("quotes.plans.classic")}
                        </option>
                        <option value="premium">
                          {billingCycle === "annual"
                            ? t("quotes.plansAnnual.premium")
                            : t("quotes.plans.premium")}
                        </option>
                        <option value="enterprise">{t("quotes.plans.enterprise")}</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all cursor-pointer disabled:opacity-60"
                  >
                    {submitting ? <Spinner className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                    <span>{submitting ? t("quotes.submitting") : t("landing.contactSubmit")}</span>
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
