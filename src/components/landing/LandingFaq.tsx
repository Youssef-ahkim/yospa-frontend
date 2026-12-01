"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLocale } from "@/i18n";

export function LandingFaq() {
  const { t } = useLocale();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    { q: t("landing.faq1Q"), a: t("landing.faq1A") },
    { q: t("landing.faq2Q"), a: t("landing.faq2A") },
    { q: t("landing.faq3Q"), a: t("landing.faq3A") },
    { q: t("landing.faq4Q"), a: t("landing.faq4A") },
    { q: t("landing.faq5Q"), a: t("landing.faq5A") },
  ];

  return (
    <section id="faq" className="py-16 lg:py-24 border-t border-[#EAE4F2] bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7455A4]">
            {t("landing.faqEyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#241B2F]">
            {t("landing.faqTitle")}
          </h2>
        </div>

        <div className="border border-[#EAE4F2] rounded-xl divide-y divide-[#EAE4F2] overflow-hidden bg-white">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className={isOpen ? "bg-[#FAF8FC]" : "bg-white"}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[15px] sm:text-base font-semibold text-[#241B2F]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7455A4] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[15px] text-[#4B4257] leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
