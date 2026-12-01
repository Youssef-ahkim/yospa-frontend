"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/i18n";
import { ArrowRight } from "lucide-react";

export function NavAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-9 w-24 bg-[#F0EAF7] rounded-lg border border-[#EAE4F2]" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#7455A4] hover:bg-[#5E4387] transition-colors"
      >
        {t("landing.dashboard")}
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-[#33283D] bg-white hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors"
    >
      {t("landing.signIn")}
    </Link>
  );
}

export function HeroAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-11 w-36 bg-[#F0EAF7] rounded-lg border border-[#EAE4F2]" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-[15px] font-semibold text-[#241B2F] bg-white hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors"
      >
        {t("landing.dashboard")}
        <ArrowRight className="w-4 h-4" />
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-[15px] font-semibold text-[#241B2F] bg-white hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors"
    >
      {t("landing.signIn")}
    </Link>
  );
}

export function FooterAuthLink() {
  const { user } = useAuth();
  const { t } = useLocale();

  return (
    <Link
      href={user ? "/dashboard" : "/login"}
      className="text-sm text-[#7A6F86] hover:text-[#33283D] transition-colors"
    >
      {user ? t("landing.dashboard") : t("landing.signIn")}
    </Link>
  );
}
