"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/i18n";
import { ArrowRight, LayoutDashboard } from "lucide-react";

export function NavAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-9 w-24 bg-[#F0EAF7] rounded-xl animate-pulse" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-sm shadow-[#7455A4]/20 transition-all"
      >
        <LayoutDashboard className="w-4 h-4" />
        {t("landing.dashboard")}
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-sm shadow-[#7455A4]/20 transition-all"
    >
      {t("landing.signIn")}
    </Link>
  );
}

export function HeroAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-12 w-44 bg-[#F0EAF7] rounded-xl animate-pulse" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all"
      >
        <LayoutDashboard className="w-4 h-4" />
        {t("landing.dashboard")}
        <ArrowRight className="w-4 h-4" />
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-[#7455A4] hover:bg-[#5E4387] shadow-lg shadow-[#7455A4]/25 transition-all"
    >
      {t("landing.getStarted")}
      <ArrowRight className="w-4 h-4" />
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
