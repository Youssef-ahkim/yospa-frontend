"use client";

import { useState } from "react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingMetrics } from "@/components/landing/LandingMetrics";
import { LandingFeatures } from "@/components/landing/LandingFeatures";
import { LandingWorkflow } from "@/components/landing/LandingWorkflow";
import { LandingPricing } from "@/components/landing/LandingPricing";
import { LandingFaqAndContact } from "@/components/landing/LandingFaqAndContact";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function LandingPage() {
  const [selectedPlan, setSelectedPlan] = useState("");

  return (
    <div className="min-h-screen bg-[#FAF8FC] text-[#33283D] flex flex-col">
      <LandingNavbar />

      <main className="flex-1">
        <LandingHero />
        <LandingMetrics />
        <LandingFeatures />
        <LandingWorkflow />
        <LandingPricing onSelectPlan={setSelectedPlan} />
        <LandingFaqAndContact
          selectedPlan={selectedPlan}
          onSelectPlan={setSelectedPlan}
        />
      </main>

      <LandingFooter />
    </div>
  );
}
