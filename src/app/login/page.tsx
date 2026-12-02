"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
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
      <div className="min-h-screen flex items-center justify-center bg-[#FAF8FC]">
        <div className="flex flex-col items-center gap-4">
          <Image
            src="/logo.png"
            alt="YoSpa"
            height={72}
            width={Math.round((72 * 1672) / 941)}
            className="h-16 sm:h-20 w-auto object-contain"
            priority
          />
          <Spinner className="w-5 h-5 text-[#7455A4]" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full flex bg-white text-[#33283D]">
      {/* Left Half: Clean Minimalist Sign-In Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-between px-6 sm:px-12 lg:px-16 py-6 sm:py-8 bg-white">
        {/* Top bar with Language Switcher */}
        <div className="flex items-center justify-end">
          <LanguageSwitcher />
        </div>

        {/* Centered Form Column */}
        <div className="w-full max-w-[400px] mx-auto my-auto py-8 space-y-7">
          {/* YoSpa Logo */}
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/logo.png"
              alt="YoSpa"
              height={56}
              width={Math.round((56 * 1672) / 941)}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Heading */}
          <div className="space-y-1.5">
            <h1 className="text-3xl font-extrabold text-[#33283D] tracking-tight">
              {t("auth.title")}
            </h1>
            <p className="text-sm text-[#7A6F86]">
              {t("auth.subtitle")}
            </p>
          </div>

          {/* Session Expired Banner */}
          {sessionExpired && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-amber-600" />
              <p className="text-sm font-medium">{t("auth.sessionExpiredDesc")}</p>
            </div>
          )}

          {/* Account Deactivated Banner */}
          {accountDeactivated && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-600" />
              <p className="text-sm font-medium">{t("auth.accountDeactivatedDesc")}</p>
            </div>
          )}

          {/* Error message */}
          {error && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#33283D]"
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
                className="block w-full px-3.5 py-2.5 border border-[#E2DAE9] rounded-xl bg-white text-[#33283D] placeholder-[#9E93AA] text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#7455A4]/25 focus:border-[#7455A4] hover:border-[#C9B8E2]"
                placeholder={t("auth.emailPlaceholder")}
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-[#33283D]"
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
                  className="block w-full px-3.5 py-2.5 pr-11 border border-[#E2DAE9] rounded-xl bg-white text-[#33283D] placeholder-[#9E93AA] text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#7455A4]/25 focus:border-[#7455A4] hover:border-[#C9B8E2]"
                  placeholder={t("auth.passwordPlaceholder")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E93AA] hover:text-[#33283D] transition-colors p-0.5 cursor-pointer"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading || countdown > 0}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#7455A4] to-[#5E4387] hover:from-[#674A94] hover:to-[#503875] shadow-md shadow-[#7455A4]/25 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 cursor-pointer"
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

        {/* Minimal Footer */}
        <div className="text-center lg:text-left">
          <p className="text-xs text-[#9E93AA]">
            © 2026 YoSpa.ma · {t("landing.footerRights")}
          </p>
        </div>
      </div>

      {/* Right Half: Framed Dashboard Preview Canvas (Horizon-inspired) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[#F4F0FA] items-center justify-end pl-14 xl:pl-20 py-12">
        {/* Soft ambient glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#C9B8E2]/30 blur-3xl" />
          <div className="absolute -bottom-24 left-10 w-80 h-80 rounded-full bg-[#E8D5B7]/25 blur-3xl" />
        </div>

        {/* Sleek Framed Dashboard Preview bleeding cleanly to the right edge */}
        <div className="relative w-full">
          <div className="w-[125%] max-w-none rounded-l-2xl border-y-[5px] border-l-[5px] border-[#1F1827] bg-white shadow-2xl shadow-[#33283D]/15 overflow-hidden">
            <Image
              src="/images/landing/dashboard.png"
              alt="YoSpa Dashboard"
              width={1920}
              height={1080}
              priority
              sizes="65vw"
              className="w-full h-auto object-cover object-left block"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
