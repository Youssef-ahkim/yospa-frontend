"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Menu, X } from "lucide-react";
import { NavAuthButton } from "@/components/AuthButtons";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/i18n";

export function LandingNavbar() {
  const { t } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: "#features", label: t("landing.navFeatures") },
    { href: "#workflow", label: t("landing.navWorkflow") },
    { href: "#pricing", label: t("landing.navPricing") },
    { href: "#faq", label: t("landing.navFaq") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8FC]/85 backdrop-blur-xl border-b border-[#EAE4F2]/80">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 bg-gradient-to-br from-[#7455A4] to-[#5E4387] rounded-xl flex items-center justify-center shadow-md shadow-[#7455A4]/25">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-extrabold tracking-tight text-[#33283D]">
              YoSpa
            </span>
            <span className="text-xs font-semibold text-[#C89B54]">.ma</span>
          </div>
        </Link>

        {/* Desktop Anchor Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5A4D66] hover:text-[#7455A4] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E5DAF3] border border-[#C9B8E2]/60 transition-colors"
          >
            {t("landing.requestDemo")}
          </a>
          <NavAuthButton />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher showIcon={false} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t("landing.navMenuClose") : t("landing.navMenuOpen")}
            aria-expanded={mobileOpen}
            className="p-2 rounded-xl text-[#33283D] hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAE4F2] bg-white/95 backdrop-blur-xl px-4 pt-3 pb-5 space-y-4 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#33283D] hover:bg-[#F0EAF7] hover:text-[#7455A4] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#EAE4F2] flex flex-col gap-2.5">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-[#7455A4] bg-[#F0EAF7] hover:bg-[#E5DAF3] border border-[#C9B8E2]/60 transition-colors"
            >
              {t("landing.requestDemo")}
            </a>
            <div onClick={() => setMobileOpen(false)} className="w-full [&>a]:w-full">
              <NavAuthButton />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
