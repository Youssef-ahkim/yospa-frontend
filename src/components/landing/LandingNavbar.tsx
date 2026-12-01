"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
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
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E5E0D8]">
      <div className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Clean Geometric Mark + Wordmark */}
        <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
          <span
            aria-hidden="true"
            className="w-6 h-6 rounded-md bg-[#1B3B2B] flex items-center justify-center"
          >
            <span className="w-2 h-2 rounded-xs bg-[#FAF8F5]" />
          </span>
          <span className="text-base font-semibold tracking-tight text-[#141413]">
            YoSpa
          </span>
        </Link>

        {/* Center Anchor Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[#57534E] hover:text-[#141413] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher variant="editorial" />
          <NavAuthButton />
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher variant="editorial" showIcon={false} />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t("landing.navMenuClose") : t("landing.navMenuOpen")}
            aria-expanded={mobileOpen}
            className="p-2 rounded-lg text-[#141413] hover:bg-[#F4F0EA] border border-[#E5E0D8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E5E0D8] bg-[#FAF8F5] px-4 pt-3 pb-5 space-y-4">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2 rounded-lg text-sm text-[#141413] hover:bg-[#F4F0EA] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div
            onClick={() => setMobileOpen(false)}
            className="pt-3 border-t border-[#E5E0D8] [&>a]:w-full"
          >
            <NavAuthButton />
          </div>
        </div>
      )}
    </header>
  );
}
