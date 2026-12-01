"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useLocale } from "@/i18n";
import { ArrowRight } from "lucide-react";

export function NavAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-9 w-24 bg-[#F4F0EA] rounded-lg border border-[#E5E0D8]" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-white bg-[#1B3B2B] hover:bg-[#142D20] transition-colors"
      >
        {t("landing.dashboard")}
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium text-[#141413] bg-white hover:bg-[#F4F0EA] border border-[#E5E0D8] transition-colors"
    >
      {t("landing.signIn")}
    </Link>
  );
}

export function HeroAuthButton() {
  const { user, isLoading } = useAuth();
  const { t } = useLocale();

  if (isLoading) {
    return <div className="h-11 w-36 bg-[#F4F0EA] rounded-lg border border-[#E5E0D8]" />;
  }

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-[#141413] bg-white hover:bg-[#F4F0EA] border border-[#E5E0D8] transition-colors"
      >
        {t("landing.dashboard")}
        <ArrowRight className="w-4 h-4" />
      </Link>
    );
  }

  return (
    <Link
      href="/login"
      className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-sm font-medium text-[#141413] bg-white hover:bg-[#F4F0EA] border border-[#E5E0D8] transition-colors"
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
      className="text-sm text-[#57534E] hover:text-[#141413] transition-colors"
    >
      {user ? t("landing.dashboard") : t("landing.signIn")}
    </Link>
  );
}
