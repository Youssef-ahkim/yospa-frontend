"use client";

import Link from "next/link";
import Image from "next/image";
import { FooterAuthLink } from "@/components/AuthButtons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";

const COPYRIGHT_YEAR = 2026;

export function LandingFooter() {
  const { t } = useLocale();

  const quickLinks = [
    { href: "#features", label: t("landing.navFeatures") },
    { href: "#workflow", label: t("landing.navWorkflow") },
    { href: "#pricing", label: t("landing.navPricing") },
    { href: "#faq", label: t("landing.navFaq") },
    { href: "#contact", label: t("landing.navContact") },
  ];

  return (
    <footer className="bg-[#FAF8FC] border-t border-[#EAE4F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/logo.png"
                alt="YoSpa"
                height={64}
                width={Math.round((64 * 1672) / 941)}
                className="h-14 sm:h-16 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-[#7A6F86] leading-relaxed max-w-sm">
              {t("landing.footerTagline")}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#33283D]">
              {t("landing.footerQuickLinks")}
            </p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#7A6F86] hover:text-[#7455A4] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Access & Language */}
          <div className="md:col-span-3 space-y-3 md:flex md:flex-col md:items-end">
            <p className="text-xs font-bold uppercase tracking-wider text-[#33283D]">
              {t("landing.footerAccess")}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <FooterAuthLink />
              <LanguageSwitcher />
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#EAE4F2] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A6F86]">
          <p>{t("landing.footerCopyright", { year: COPYRIGHT_YEAR })}</p>
          <div className="flex items-center gap-5">
            <a href="#faq" className="hover:text-[#33283D] transition-colors">
              {t("landing.footerPrivacy")}
            </a>
            <a href="#contact" className="hover:text-[#33283D] transition-colors">
              {t("landing.footerTerms")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
