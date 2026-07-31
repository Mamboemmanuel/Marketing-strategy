import React from "react";
import { Sparkles, FileText, Calendar, Compass } from "lucide-react";

interface NavigationProps {
  onOpenBlueprint: () => void;
  onOpenConsultation: () => void;
  onScrollToSection: (sectionId: string) => void;
  isBlueprintOpen: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenBlueprint,
  onOpenConsultation,
  onScrollToSection,
  isBlueprintOpen,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#0A2540]/10 bg-[#0A2540]/95 backdrop-blur-md text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <div
          onClick={() => onScrollToSection("hero")}
          className="flex cursor-pointer items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0066FF] font-bold text-white shadow-md shadow-[#0066FF]/20">
            KM
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold tracking-tight text-white">
                Kiran Markets
              </span>
              <span className="rounded bg-[#F0F5FF]/15 px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-[#F0F5FF] uppercase">
                Strategic Agency
              </span>
            </div>
            <p className="text-xs text-[#F0F5FF]/70">
              B2B Category Dominance & Demand Gen
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-[#F0F5FF]/90 md:flex">
          <button
            onClick={() => onScrollToSection("nova-agent")}
            className="flex items-center gap-1.5 transition-colors hover:text-[#0066FF]"
          >
            <Sparkles className="h-4 w-4 text-[#0066FF]" />
            Nova AI Audit
          </button>
          <button
            onClick={() => onScrollToSection("services")}
            className="transition-colors hover:text-white"
          >
            Services
          </button>
          <button
            onClick={() => onScrollToSection("trust-signals")}
            className="transition-colors hover:text-white"
          >
            Case Studies
          </button>
          <button
            onClick={() => onScrollToSection("process")}
            className="transition-colors hover:text-white"
          >
            Timeline
          </button>
          <button
            onClick={() => onScrollToSection("testimonials")}
            className="transition-colors hover:text-white"
          >
            Testimonials
          </button>
        </nav>

        {/* Executive Action Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            onClick={onOpenBlueprint}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
              isBlueprintOpen
                ? "bg-[#0066FF] text-white shadow-md shadow-[#0066FF]/30"
                : "border border-[#F0F5FF]/30 bg-[#F0F5FF]/10 text-white hover:bg-[#F0F5FF]/20"
            }`}
            title="Inspect Section-by-Section Copy & Visual Blueprint"
          >
            <FileText className="h-4 w-4 text-[#0066FF]" />
            <span className="hidden sm:inline">📐 Strategy Blueprint</span>
            <span className="sm:hidden">Blueprint</span>
          </button>

          <button
            onClick={onOpenConsultation}
            className="flex items-center gap-2 rounded-lg bg-[#0066FF] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#0052CC] hover:shadow-lg hover:shadow-[#0066FF]/25 sm:text-sm"
          >
            <Calendar className="h-4 w-4" />
            <span className="hidden sm:inline">Book Strategy Call</span>
            <span className="sm:hidden">Book Call</span>
          </button>
        </div>
      </div>
    </header>
  );
};
