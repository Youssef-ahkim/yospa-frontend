"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2, AlertCircle, Info, Send, Sparkles } from "lucide-react";
import { apiFetch, ApiError } from "@/lib/api";
import { QuotePlanInterest } from "@/types";
import { Spinner } from "@/components/ui/Spinner";
import { useLocale } from "@/i18n";

export type BillingCycle = "monthly" | "annual";

interface QuoteRequestModalProps {
  open: boolean;
  onClose: () => void;
  initialPlan?: QuotePlanInterest;
  initialBillingCycle?: BillingCycle;
}

export function QuoteRequestModal({
  open,
  onClose,
  initialPlan = "enterprise",
  initialBillingCycle = "monthly",
}: QuoteRequestModalProps) {
  const { t } = useLocale();

  const [fullName, setFullName] = useState("");
  const [spaName, setSpaName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [branchesCount, setBranchesCount] = useState("1");
  const [teamSize, setTeamSize] = useState("");
  const [planInterest, setPlanInterest] = useState<QuotePlanInterest>(initialPlan);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>(initialBillingCycle);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyRequested, setAlreadyRequested] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setGlobalError(null);
    setAlreadyRequested(false);
    setFieldErrors({});

    const parsedBranches = Math.max(1, Math.min(500, parseInt(branchesCount, 10) || 1));
    const trimmedMessage = message.trim();
    const billingTag =
      planInterest !== "enterprise"
        ? `[${t("quotes.billingCycle")}: ${
            billingCycle === "annual" ? t("landing.pricingAnnual") : t("landing.pricingMonthly")
          }]`
        : "";
    const finalMessage =
      billingTag && trimmedMessage
        ? `${billingTag} ${trimmedMessage}`
        : billingTag || trimmedMessage || null;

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
          branches_count: parsedBranches,
          team_size: teamSize || null,
          plan_interest: planInterest,
          message: finalMessage,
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
          setGlobalError(t("quotes.rateLimitError"));
        } else {
          setGlobalError(err.message || t("quotes.genericError"));
        }
      } else {
        setGlobalError(t("quotes.genericError"));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setFullName("");
    setSpaName("");
    setEmail("");
    setPhone("");
    setCity("");
    setBranchesCount("1");
    setTeamSize("");
    setMessage("");
    setWebsite("");
    setSubmitted(false);
    setGlobalError(null);
    setFieldErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#1A1324]/55 backdrop-blur-xs">
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="relative z-10 bg-white rounded-3xl w-[calc(100vw-1.5rem)] max-w-xl max-h-[90dvh] overflow-y-auto shadow-2xl border border-[#EAE4F2] animate-in fade-in zoom-in-95 duration-150"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-5 sm:px-6 py-4 border-b border-[#EAE4F2] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#F0EAF7] text-[#7455A4] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 id="quote-modal-title" className="text-base sm:text-lg font-bold text-[#33283D] truncate">
                {t("quotes.modalTitle")}
              </h2>
              <p className="text-xs text-[#7A6F86] line-clamp-1">
                {t("quotes.modalSubtitle")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="p-2.5 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-[#7A6F86] hover:text-[#33283D] hover:bg-[#FAF8FC] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#33283D]">
                {t("quotes.successTitle")}
              </h3>
              <p className="text-sm text-[#5A4D66] max-w-md mx-auto leading-relaxed">
                {t("quotes.successDesc", { name: fullName, spa: spaName })}
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="mt-2 inline-flex items-center justify-center px-6 py-3 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-md shadow-[#7455A4]/20 transition-all cursor-pointer"
              >
                {t("common.close")}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {alreadyRequested && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-medium leading-relaxed">
                  <Info className="w-4 h-4 mt-0.5 shrink-0 text-amber-600" />
                  <span>{t("quotes.alreadyRequested")}</span>
                </div>
              )}

              {globalError && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{globalError}</span>
                </div>
              )}

              {/* Honeypot field — invisible to humans, traps bots */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="quote-website">Website</label>
                <input
                  id="quote-website"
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
                  <label htmlFor="quote-full-name" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.fullName")} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-full-name"
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t("quotes.fullNamePlaceholder")}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                  {fieldErrors.full_name?.[0] && (
                    <p className="text-xs text-rose-600">{fieldErrors.full_name[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-spa-name" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.spaName")} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-spa-name"
                    type="text"
                    required
                    maxLength={150}
                    value={spaName}
                    onChange={(e) => setSpaName(e.target.value)}
                    placeholder={t("quotes.spaNamePlaceholder")}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                  {fieldErrors.spa_name?.[0] && (
                    <p className="text-xs text-rose-600">{fieldErrors.spa_name[0]}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="quote-email" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.email")} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("quotes.emailPlaceholder")}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                  {fieldErrors.email?.[0] && (
                    <p className="text-xs text-rose-600">{fieldErrors.email[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-phone" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.phone")} <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    minLength={8}
                    maxLength={25}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t("quotes.phonePlaceholder")}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                  {fieldErrors.phone?.[0] && (
                    <p className="text-xs text-rose-600">{fieldErrors.phone[0]}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="quote-city" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.city")}
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    maxLength={100}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={t("quotes.cityPlaceholder")}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-branches" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.branchesCount")}
                  </label>
                  <input
                    id="quote-branches"
                    type="number"
                    min={1}
                    max={500}
                    value={branchesCount}
                    onChange={(e) => setBranchesCount(e.target.value)}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  />
                  {fieldErrors.branches_count?.[0] && (
                    <p className="text-xs text-rose-600">{fieldErrors.branches_count[0]}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="quote-team-size" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.teamSize")}
                  </label>
                  <select
                    id="quote-team-size"
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    disabled={submitting}
                    className="w-full px-3 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  >
                    <option value="">{t("quotes.teamSizeOptional")}</option>
                    <option value="1-5">{t("quotes.teamSize1_5")}</option>
                    <option value="6-15">{t("quotes.teamSize6_15")}</option>
                    <option value="15+">{t("quotes.teamSize15Plus")}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className={`${planInterest === "enterprise" ? "sm:col-span-12" : "sm:col-span-7"} space-y-1.5`}>
                  <label htmlFor="quote-plan" className="block text-xs font-semibold text-[#33283D]">
                    {t("quotes.planInterest")}
                  </label>
                  <select
                    id="quote-plan"
                    value={planInterest}
                    onChange={(e) => setPlanInterest(e.target.value as QuotePlanInterest)}
                    disabled={submitting}
                    className="w-full px-3.5 py-2.5 min-h-[42px] rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm font-medium text-[#33283D] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors"
                  >
                    <option value="enterprise">{t("quotes.plans.enterprise")}</option>
                    <option value="premium">
                      {billingCycle === "annual"
                        ? t("quotes.plansAnnual.premium")
                        : t("quotes.plans.premium")}
                    </option>
                    <option value="classic">
                      {billingCycle === "annual"
                        ? t("quotes.plansAnnual.classic")
                        : t("quotes.plans.classic")}
                    </option>
                  </select>
                </div>

                {planInterest !== "enterprise" && (
                  <div className="sm:col-span-5 space-y-1.5">
                    <span className="block text-xs font-semibold text-[#33283D]">
                      {t("quotes.billingCycle")}
                    </span>
                    <div
                      role="group"
                      aria-label={t("quotes.billingCycle")}
                      className="grid grid-cols-2 p-1 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] min-h-[42px]"
                    >
                      <button
                        type="button"
                        aria-pressed={billingCycle === "monthly"}
                        onClick={() => setBillingCycle("monthly")}
                        disabled={submitting}
                        className={`rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          billingCycle === "monthly"
                            ? "bg-[#7455A4] text-white shadow-xs"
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
                        className={`rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          billingCycle === "annual"
                            ? "bg-[#7455A4] text-white shadow-xs"
                            : "text-[#5A4D66] hover:text-[#33283D]"
                        }`}
                      >
                        {t("landing.pricingAnnual")}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="quote-message" className="block text-xs font-semibold text-[#33283D]">
                  {t("quotes.message")}
                </label>
                <textarea
                  id="quote-message"
                  rows={3}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("quotes.messagePlaceholder")}
                  disabled={submitting}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#EAE4F2] bg-[#FAF8FC] text-sm text-[#33283D] placeholder-[#9B8FA8] focus:bg-white focus:border-[#7455A4] focus:outline-none transition-colors resize-y"
                />
                {fieldErrors.message?.[0] && (
                  <p className="text-xs text-rose-600">{fieldErrors.message[0]}</p>
                )}
              </div>

              <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={submitting}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-[#5A4D66] bg-[#FAF8FC] hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors cursor-pointer"
                >
                  {t("common.cancel")}
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all cursor-pointer disabled:opacity-60"
                >
                  {submitting ? <Spinner className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  <span>{submitting ? t("quotes.submitting") : t("quotes.submit")}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
