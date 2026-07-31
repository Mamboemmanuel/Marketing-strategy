import React, { useState } from "react";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { NovaAgentContainer } from "./components/NovaAgentContainer";
import { ServicesOverview } from "./components/ServicesOverview";
import { TrustSignals } from "./components/TrustSignals";
import { BlueprintDrawer } from "./components/BlueprintDrawer";
import { ConsultationModal } from "./components/ConsultationModal";

export default function App() {
  const [isBlueprintOpen, setIsBlueprintOpen] = useState(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#0A2540] antialiased selection:bg-[#0066FF] selection:text-white">
      {/* Sticky Navigation Bar */}
      <Navigation
        onOpenBlueprint={() => setIsBlueprintOpen(true)}
        onOpenConsultation={() => setIsConsultationOpen(true)}
        onScrollToSection={scrollToSection}
        isBlueprintOpen={isBlueprintOpen}
      />

      {/* Main Page Content - Section-by-Section Homepage Layout */}
      <main>
        {/* 01. Hero Section */}
        <HeroSection
          onStartAudit={() => scrollToSection("nova-agent")}
          onOpenConsultation={() => setIsConsultationOpen(true)}
          onOpenBlueprint={() => setIsBlueprintOpen(true)}
        />

        {/* 02. Embedded AI Marketing Strategist Container ('Nova') */}
        <NovaAgentContainer
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* 03. Services Overview (4 Core Pillars + ROI Estimator Modal) */}
        <ServicesOverview
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />

        {/* 04, 05, 06, 07. Social Proof, Case Studies, Timeline, Testimonials, CTA */}
        <TrustSignals
          onOpenConsultation={() => setIsConsultationOpen(true)}
        />
      </main>

      {/* Executive Footer */}
      <footer className="border-t border-[#0A2540]/10 bg-[#0A2540] py-12 text-[#F0F5FF]/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0066FF] font-bold text-white">
                KM
              </div>
              <div>
                <p className="text-base font-bold text-white">Kiran Markets</p>
                <p className="text-xs text-[#F0F5FF]/60">
                  Strategic Marketing & Category Dominance for B2B Challengers
                </p>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-[#F0F5FF]/80">
              <button
                onClick={() => scrollToSection("hero")}
                className="hover:text-white"
              >
                01. Hero & Positioning
              </button>
              <button
                onClick={() => scrollToSection("nova-agent")}
                className="hover:text-white"
              >
                02. Nova AI Audit
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="hover:text-white"
              >
                03. 4 Core Pillars
              </button>
              <button
                onClick={() => scrollToSection("trust-signals")}
                className="hover:text-white"
              >
                04. Social Proof
              </button>
              <button
                onClick={() => scrollToSection("process")}
                className="hover:text-white"
              >
                05. 90-Day Timeline
              </button>
              <button
                onClick={() => setIsBlueprintOpen(true)}
                className="text-[#0066FF] hover:underline"
              >
                📐 Inspect Copy & UI Blueprint
              </button>
            </div>

            <div className="text-center text-xs text-[#F0F5FF]/50 md:text-right">
              <p>© {new Date().getFullYear()} Kiran Markets Strategic Agency. All rights reserved.</p>
              <p className="mt-1">Designed for Executive B2B Category Leadership.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Section-by-Section Blueprint Inspector Drawer */}
      <BlueprintDrawer
        isOpen={isBlueprintOpen}
        onClose={() => setIsBlueprintOpen(false)}
        onScrollToSection={scrollToSection}
      />

      {/* Founder Consultation Scheduling Modal */}
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </div>
  );
}
