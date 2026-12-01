"use client";

import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingPillars } from "@/components/landing/LandingPillars";
import { LandingWorkflow } from "@/components/landing/LandingWorkflow";
import { LandingPricing } from "@/components/landing/LandingPricing";
import { LandingContactAndFooter } from "@/components/landing/LandingContactAndFooter";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#33283D] flex flex-col">
      <LandingNavbar />

      <main className="flex-1">
        <LandingHero />
        <LandingPillars />
        <LandingWorkflow />
        <LandingPricing />
      </main>

      <LandingContactAndFooter />
    </div>
  );
}
