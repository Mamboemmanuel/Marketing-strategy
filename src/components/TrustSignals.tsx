import React, { useState } from "react";
import {
  ShieldCheck,
  TrendingUp,
  BarChart,
  Clock,
  Quote,
  CheckCircle2,
  ArrowRight,
  Filter,
} from "lucide-react";
import {
  METRIC_HIGHLIGHTS,
  CASE_STUDIES,
  PROCESS_TIMELINE,
  CLIENT_TESTIMONIALS,
} from "../data/blueprintData";

interface TrustSignalsProps {
  onOpenConsultation: () => void;
}

const SECTOR_FILTERS = ["All", "SaaS", "FinTech", "DeepTech", "Enterprise Services"] as const;

export const TrustSignals: React.FC<TrustSignalsProps> = ({
  onOpenConsultation,
}) => {
  const [selectedSector, setSelectedSector] = useState<string>("All");

  const filteredCases =
    selectedSector === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.sector === selectedSector);

  return (
    <div className="bg-white">
      {/* 04. SOCIAL PROOF METRICS & CASE STUDIES */}
      <section id="trust-signals" className="bg-[#0A2540] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Metrics Ribbon */}
          <div className="text-center">
            <span className="rounded-full bg-[#0066FF]/20 px-3.5 py-1 text-xs font-bold tracking-wider text-[#F0F5FF] uppercase">
              04. Social Proof & Verified Performance
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engineered for Multi-Million Dollar Pipeline Growth
            </h2>
            <p className="mx-auto mt-4 max-w-3xl text-lg text-[#F0F5FF]/80">
              Explore verified performance metrics and executive case studies from
              high-growth B2B leaders who partnered with Kiran Markets.
            </p>
          </div>

          {/* Key Metric Highlights Grid */}
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {METRIC_HIGHLIGHTS.map((metric, idx) => (
              <div
                key={idx}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm transition-transform hover:-translate-y-1"
              >
                <p className="text-4xl font-extrabold text-[#0066FF] sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-2 text-base font-bold text-white">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs font-medium text-[#F0F5FF]/70">
                  {metric.caption}
                </p>
                {metric.trend && (
                  <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-[#0066FF]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#F0F5FF]">
                    <TrendingUp className="h-3 w-3 text-[#0066FF]" />
                    <span>{metric.trend}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Filterable Case Studies */}
          <div className="mt-20">
            <div className="flex flex-col items-center justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Verified Executive Case Studies
                </h3>
                <p className="text-sm text-[#F0F5FF]/70">
                  Filter by B2B sector to examine our category dominance playbook
                </p>
              </div>

              {/* Sector Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <Filter className="mr-1 h-4 w-4 text-[#0066FF]" />
                {SECTOR_FILTERS.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => setSelectedSector(sector)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      selectedSector === sector
                        ? "bg-[#0066FF] text-white shadow-md shadow-[#0066FF]/30"
                        : "border border-white/15 bg-white/5 text-[#F0F5FF]/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
            </div>

            {/* Case Study Cards Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {filteredCases.map((cs) => (
                <div
                  key={cs.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A2540]/80 p-6 sm:p-8 transition-all hover:border-[#0066FF]/60 hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#0066FF]/20 px-2.5 py-1 text-xs font-bold text-[#F0F5FF]">
                        {cs.sector} Case Study
                      </span>
                      <span className="text-xs font-semibold text-[#F0F5FF]/60">
                        {cs.duration}
                      </span>
                    </div>

                    <h4 className="mt-4 text-xl font-bold text-white sm:text-2xl">
                      {cs.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed text-[#F0F5FF]/80">
                      {cs.description}
                    </p>

                    {cs.quote && (
                      <div className="mt-5 rounded-xl border-l-4 border-[#0066FF] bg-white/5 p-4">
                        <p className="text-xs italic text-[#F0F5FF]">
                          "{cs.quote}"
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                    <div>
                      <p className="text-xs text-[#F0F5FF]/60 uppercase">
                        Verified Outcome
                      </p>
                      <p className="text-lg font-bold text-[#0066FF]">
                        {cs.metricValue} {cs.metricLabel}
                      </p>
                    </div>

                    <button
                      onClick={onOpenConsultation}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-[#0066FF]"
                    >
                      <span>Replicate for your brand</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. STRATEGY PROCESS TIMELINE */}
      <section id="process" className="bg-[#F0F5FF] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-[#0066FF]/15 px-3.5 py-1 text-xs font-bold tracking-wider text-[#0066FF] uppercase">
              05. Strategy Process Timeline
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl lg:text-5xl">
              Our 4-Phase Strategy Execution Timeline
            </h2>
            <p className="mt-4 text-lg text-[#4A5568]">
              A structured, transparent methodology designed to move from
              strategic discovery to compounding revenue velocity in 90 days.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_TIMELINE.map((step, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between rounded-2xl border border-[#0A2540]/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#0066FF] hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-lg bg-[#0A2540] px-3 py-1 text-xs font-bold text-white">
                      {step.step}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-[#0066FF]">
                      <Clock className="h-3.5 w-3.5" />
                      {step.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0A2540]">
                    {step.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-[#0A2540]/10 bg-[#F0F5FF]/60 p-3.5">
                  <p className="text-[10px] font-bold tracking-wider text-[#0A2540] uppercase">
                    Phase Milestone Deliverable
                  </p>
                  <p className="mt-1 text-xs font-bold text-[#0066FF]">
                    ✓ {step.milestone}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onOpenConsultation}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A2540] px-7 py-4 text-base font-bold text-white shadow-lg transition-all hover:bg-[#0066FF]"
            >
              <span>Initiate Phase 01 Discovery Audit With Kiran</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 06. EXECUTIVE TESTIMONIALS */}
      <section id="testimonials" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full bg-[#F0F5FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#0066FF] uppercase">
              06. Peer Executive Endorsements
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl lg:text-5xl">
              What B2B Founders & CMOs Say About Kiran Markets
            </h2>
            <p className="mt-4 text-lg text-[#4A5568]">
              We build long-term partnerships with executive teams who demand
              rigor, transparency, and measurable financial outcomes.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {CLIENT_TESTIMONIALS.map((t, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-[#0A2540]/10 bg-white p-7 shadow-sm transition-all hover:border-[#0066FF]/40 hover:shadow-xl"
              >
                <div>
                  <Quote className="h-8 w-8 text-[#0066FF]/30" />
                  <p className="mt-4 text-base leading-relaxed text-[#0A2540]">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-[#0A2540]/10 pt-5">
                  <img
                    src={t.avatar}
                    alt={t.author}
                    className="h-12 w-12 rounded-full object-cover shadow-sm"
                  />
                  <div>
                    <p className="text-sm font-bold text-[#0A2540]">{t.author}</p>
                    <p className="text-xs font-medium text-[#4A5568]">
                      {t.title} • {t.company}
                    </p>
                    <span className="mt-1 inline-block rounded bg-[#F0F5FF] px-2 py-0.5 text-[10px] font-semibold text-[#0066FF]">
                      Verified {t.sector} Client
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 07. FINAL EXECUTIVE CTA BANNER */}
      <section id="cta" className="bg-[#0A2540] py-16 text-white sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="rounded-full bg-[#0066FF]/20 px-4 py-1.5 text-xs font-bold tracking-wider text-[#F0F5FF] uppercase">
            07. Final Consultation Call To Action
          </span>
          <h2 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Scale Your B2B Category Leadership?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-[#F0F5FF]/85">
            Schedule a direct, 45-minute strategic discovery call with Kiran,
            Founder of Kiran Markets. No junior account managers—just direct
            executive strategy.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
            <button
              onClick={onOpenConsultation}
              className="w-full rounded-xl bg-[#0066FF] px-8 py-4 text-base font-bold text-white shadow-xl shadow-[#0066FF]/30 transition-all hover:bg-[#0052CC] sm:w-auto"
            >
              Schedule Strategy Call with Kiran →
            </button>
            <a
              href="#nova-agent"
              className="w-full rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-base font-semibold text-white transition-all hover:bg-white/10 sm:w-auto"
            >
              Try Nova AI Discovery Audit Above
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[#F0F5FF]/70">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
              Direct Founder Strategy Call
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
              Guaranteed 24-Hour Response
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0066FF]" />
              100% Confidential Discovery
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
