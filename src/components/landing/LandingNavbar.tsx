"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
    { href: "#faq", label: t("landing.navFaq") },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8FC]/95 backdrop-blur-sm border-b border-[#EAE4F2]">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <Link href="/" className="inline-flex items-center shrink-0">
          <Image
            src="/logo.png"
            alt="YoSpa"
            height={56}
            width={Math.round((56 * 1672) / 941)}
            className="h-12 sm:h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Center Anchor Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-medium text-[#4B4257] hover:text-[#241B2F] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher />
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
            className="p-2 rounded-lg text-[#241B2F] hover:bg-[#F0EAF7] border border-[#EAE4F2] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#EAE4F2] bg-[#FAF8FC] px-4 pt-3 pb-5 space-y-4">
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#241B2F] hover:bg-[#F0EAF7] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div
            onClick={() => setMobileOpen(false)}
            className="pt-3 border-t border-[#EAE4F2] [&>a]:w-full"
          >
            <NavAuthButton />
          </div>
        </div>
      )}
    </header>
  );
}
