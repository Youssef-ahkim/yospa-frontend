"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth, User } from "@/context/AuthContext";
import { apiFetch, ApiError, getSafeRedirectPath } from "@/lib/api";
import { Spinner } from "@/components/ui/Spinner";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

interface LoginResponse {
  message?: string;
  token: string;
  user: User;
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
          <div className="flex flex-col items-center gap-3">
            <Image
              src="/logo.png"
              alt="YoSpa"
              height={72}
              width={Math.round((72 * 1672) / 941)}
              className="h-16 sm:h-20 w-auto object-contain"
              priority
            />
            <Spinner className="w-5 h-5 text-indigo-500" />
          </div>
        </div>
      }
    >
      <LoginFormContent />
    </Suspense>
  );
}

function LoginFormContent() {
  const { t } = useLocale();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionExpired, setSessionExpired] = useState(false);
  const [accountDeactivated, setAccountDeactivated] = useState(false);
  const [countdown, setCountdown] = useState<number>(0);
  const [rateLimitMsg, setRateLimitMsg] = useState<string>("");

  const { login, user, isLoading: isAuthLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const nextParam = searchParams.get("next");
  const isExpired = searchParams.get("expired") === "1";
  const isDeactivated = searchParams.get("deactivated") === "1";

  // Handle one-time session expiry banner and strip expired=1 from URL
  useEffect(() => {
    if (isExpired) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Check query param for session expiry on mount
      setSessionExpired(true);
      const isPlatform = nextParam?.startsWith("/platform");
      const safeNext = getSafeRedirectPath(nextParam, isPlatform ? "superuser" : null);
      const isDefault = safeNext === "/dashboard" || safeNext === "/platform";
      const nextQuery = nextParam && !isDefault ? `?next=${encodeURIComponent(safeNext)}` : "";
      router.replace(`/login${nextQuery}`, { scroll: false });
    }
  }, [isExpired, nextParam, router]);

  // Handle one-time account deactivated banner and strip deactivated=1 from URL
  useEffect(() => {
    if (isDeactivated) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Check query param for deactivated notification on mount
      setAccountDeactivated(true);
      router.replace("/login", { scroll: false });
    }
  }, [isDeactivated, router]);

  // Wait for auth to finish loading before redirecting an already signed-in user
  useEffect(() => {
    if (!isAuthLoading && user) {
      const destination = getSafeRedirectPath(nextParam, user.role);
      router.replace(destination);
    }
  }, [user, isAuthLoading, nextParam, router]);

  // Live countdown timer for 429 rate limit
  useEffect(() => {
    if (countdown <= 0) return;

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setError(null);
          setRateLimitMsg("");
          return 0;
        }
        const next = prev - 1;
        setError(`${rateLimitMsg} ${t("auth.tryAgainIn", { seconds: next })}`);
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [countdown, rateLimitMsg, t]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (countdown > 0) return;
    setError(null);
    setIsLoading(true);

    try {
      const data = await apiFetch<LoginResponse>("/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const destination = getSafeRedirectPath(nextParam);
      // Single redirect handled by login()
      login(data.token, data.user, destination);
    } catch (err: unknown) {
      if (err instanceof ApiError && err.status === 429) {
        const seconds = err.retryAfter && err.retryAfter > 0 ? err.retryAfter : 60;
        const msg = err.message || t("auth.rateLimit");
        setCountdown(seconds);
        setRateLimitMsg(msg);
        setError(`${msg} ${t("auth.tryAgainIn", { seconds })}`);
      } else {
        setError(err instanceof Error ? err.message : t("auth.invalidCredentials"));
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Render nothing while verifying existing session or redirecting signed-in user
  if (isAuthLoading || user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="flex flex-col items-center gap-3">
          <Image
            src="/logo.png"
            alt="YoSpa"
            height={72}
            width={Math.round((72 * 1672) / 941)}
            className="h-16 sm:h-20 w-auto object-contain"
            priority
          />
          <Spinner className="w-5 h-5 text-indigo-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex relative">
      {/* Top right language switcher */}
      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>

      {/* Left branding panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 flex-col justify-between p-12">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-32 -right-16 w-80 h-80 bg-purple-400/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/10 rounded-full blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center">
          <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-md">
            <Image
              src="/logo.png"
              alt="YoSpa"
              height={56}
              width={Math.round((56 * 1672) / 941)}
              className="h-14 w-auto object-contain"
              priority
            />
          </div>
        </div>

        {/* Center content */}
        <div className="relative space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/90 text-xs font-medium">{t("landing.heroBadge")}</span>
          </div>
          <h1 className="text-4xl font-extrabold text-white leading-tight tracking-tight">
            {t("landing.heroTitle")}<br />
            <span className="text-indigo-200">{t("landing.heroTitleHighlight")}</span>
          </h1>
          <p className="text-indigo-200 text-base leading-relaxed max-w-sm">
            {t("landing.heroSubtitle")}
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {[t("nav.clients"), t("nav.reservations"), t("dashboard.revenue"), t("landing.featureClientsTitle")].map((f) => (
              <span
                key={f}
                className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/80 text-xs font-medium backdrop-blur-sm"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="relative">
          <p className="text-indigo-300/70 text-xs">
            © 2026 Yospa · {t("landing.footerRights")}
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 px-6 py-12">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center justify-center">
            <Image
              src="/logo.png"
              alt="YoSpa"
              height={64}
              width={Math.round((64 * 1672) / 941)}
              className="h-16 w-auto object-contain"
              priority
            />
          </div>

          {/* Heading */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
              {t("auth.title")}
            </h2>
            <p className="text-sm text-gray-500">
              {t("auth.subtitle")}
            </p>
          </div>

          {/* Session Expired Banner */}
          {sessionExpired && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
              <p className="text-sm font-medium">{t("auth.sessionExpiredDesc")}</p>
            </div>
          )}

          {/* Account Deactivated Banner */}
          {accountDeactivated && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
              <p className="text-sm font-medium">{t("auth.accountDeactivatedDesc")}</p>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                {t("auth.emailLabel")}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-white shadow-sm placeholder-gray-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-300"
                placeholder={t("auth.emailPlaceholder")}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                {t("auth.passwordLabel")}
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-4 py-2.5 pr-11 border border-gray-200 rounded-xl bg-white shadow-sm placeholder-gray-400 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 hover:border-gray-300"
                  placeholder={t("auth.passwordPlaceholder")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5 cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || countdown > 0}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 shadow-md shadow-indigo-200 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Spinner className="w-4 h-4" />
                  {t("auth.signingIn")}
                </>
              ) : countdown > 0 ? (
                t("auth.tryAgainIn", { seconds: countdown })
              ) : (
                t("auth.signInButton")
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
