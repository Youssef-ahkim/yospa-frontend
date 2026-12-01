"use client";

import { useState } from "react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingPillars } from "@/components/landing/LandingPillars";
import { LandingWorkflow } from "@/components/landing/LandingWorkflow";
import { LandingPricing, PlanId } from "@/components/landing/LandingPricing";
import { LandingFaq } from "@/components/landing/LandingFaq";
import { LandingContactAndFooter } from "@/components/landing/LandingContactAndFooter";

export default function LandingPage() {
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("pro");

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#241B2F] flex flex-col">
      <LandingNavbar />

      <main className="flex-1">
        <LandingHero />
        <LandingPillars />
        <LandingWorkflow />
        <LandingPricing onSelectPlan={setSelectedPlan} />
        <LandingFaq />
      </main>

      <LandingContactAndFooter
        selectedPlan={selectedPlan}
        onSelectPlan={setSelectedPlan}
      />
    </div>
  );
}
