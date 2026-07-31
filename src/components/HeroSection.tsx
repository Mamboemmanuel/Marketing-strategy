import React from "react";
import { Sparkles, ArrowRight, Calendar, ShieldCheck, TrendingUp } from "lucide-react";
import { CLIENT_LOGOS } from "../data/blueprintData";

interface HeroSectionProps {
  onStartAudit: () => void;
  onOpenConsultation: () => void;
  onOpenBlueprint: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartAudit,
  onOpenConsultation,
  onOpenBlueprint,
}) => {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-[#0A2540] pt-12 pb-20 text-white sm:pt-16 sm:pb-28"
    >
      {/* Geometric background grid and glow */}
      <div className="pointer-events-none absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(#0066FF_1px,transparent_1px)] [background-size:24px_24px]"></div>
      </div>
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#0066FF]/20 blur-3xl"></div>
      <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-[#0066FF]/10 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Executive Proof Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F0F5FF]/20 bg-[#F0F5FF]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#F0F5FF] uppercase backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4 text-[#0066FF]" />
            <span>Trusted by 40+ Enterprise & Series B+ Leaders</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]"></span>
            <span>$48M+ Pipeline Attributed</span>
          </div>

          {/* High-Converting Headline */}
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-tight">
            Turn Commodity B2B Offerings Into{" "}
            <span className="bg-gradient-to-r from-[#0066FF] via-[#3385FF] to-[#66A3FF] bg-clip-text text-transparent">
              Undisputed Category Leaders.
            </span>
          </h1>

          {/* Executive Subheadline */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#F0F5FF]/85 sm:text-xl">
            We architect data-driven go-to-market engines, authoritative brand
            positioning, and predictable demand pipelines for high-growth B2B
            technology and enterprise services brands.
          </p>

          {/* Primary CTA Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <button
              onClick={onStartAudit}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#0066FF] px-7 py-4 text-base font-bold text-white shadow-xl shadow-[#0066FF]/30 transition-all hover:bg-[#0052CC] sm:w-auto"
            >
              <Sparkles className="h-5 w-5 text-white transition-transform group-hover:scale-110" />
              <span>Start Interactive Discovery Audit with Nova</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenConsultation}
              className="flex w-full items-center justify-center gap-2.5 rounded-xl border-2 border-[#F0F5FF]/25 bg-transparent px-6 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10 sm:w-auto"
            >
              <Calendar className="h-5 w-5 text-[#0066FF]" />
              <span>Schedule Founder Strategy Call</span>
            </button>
          </div>

          {/* Mini Guarantee / Trust Statement */}
          <p className="mt-4 text-xs font-medium text-[#F0F5FF]/60">
            ⚡ Instant AI diagnostic audit available 24/7 • Direct founder
            consultation • No junior account managers
          </p>
        </div>

        {/* Live Client Logo Bar */}
        <div className="mt-16 border-t border-[#F0F5FF]/10 pt-10 text-center">
          <p className="text-xs font-semibold tracking-wider text-[#F0F5FF]/60 uppercase">
            Architecting Category Dominance For B2B Challengers & Leaders
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENT_LOGOS.map((client, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-lg border border-[#F0F5FF]/10 bg-[#0A2540]/60 p-3.5 transition-colors hover:border-[#0066FF]/50"
              >
                <span className="text-sm font-bold tracking-tight text-white">
                  {client.name}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#F0F5FF]/60">
                  {client.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
