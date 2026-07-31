import React, { useState } from "react";
import {
  Target,
  TrendingUp,
  BarChart3,
  Cpu,
  CheckCircle,
  ArrowRight,
  Calculator,
  X,
  Sparkles,
} from "lucide-react";
import { CORE_SERVICES } from "../data/blueprintData";
import { ServiceCardItem } from "../types";

interface ServicesOverviewProps {
  onOpenConsultation: () => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({
  onOpenConsultation,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceCardItem | null>(
    null
  );
  const [showRoiModal, setShowRoiModal] = useState(false);

  // ROI Calculator state
  const [monthlySpend, setMonthlySpend] = useState<number>(25000);
  const [averageDealSize, setAverageDealSize] = useState<number>(80000);
  const [currentWinRate, setCurrentWinRate] = useState<number>(18);

  // Calculated ROI estimates
  const estimatedPipelineLift = Math.round(monthlySpend * 3.4);
  const estimatedNewDeals = Math.max(2, Math.round((estimatedPipelineLift * ((currentWinRate + 12) / 100)) / averageDealSize));
  const estimatedAnnualARR = Math.round(estimatedNewDeals * averageDealSize);
  const estimatedCacReduction = 38; // percentage

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Target":
        return <Target className="h-6 w-6 text-[#0066FF]" />;
      case "TrendingUp":
        return <TrendingUp className="h-6 w-6 text-[#0066FF]" />;
      case "BarChart3":
        return <BarChart3 className="h-6 w-6 text-[#0066FF]" />;
      case "Cpu":
        return <Cpu className="h-6 w-6 text-[#0066FF]" />;
      default:
        return <Target className="h-6 w-6 text-[#0066FF]" />;
    }
  };

  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="rounded-full bg-[#F0F5FF] px-3.5 py-1 text-xs font-bold tracking-wider text-[#0066FF] uppercase">
            03. Core Services Architecture
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl lg:text-5xl">
            Four Pillars of B2B Market Dominance
          </h2>
          <p className="mt-4 text-lg text-[#4A5568]">
            We reject vanity metrics. Our full-stack strategic marketing
            methodology connects every brand narrative directly to pipeline
            velocity and verified ARR growth.
          </p>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => setShowRoiModal(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#0066FF]/30 bg-[#F0F5FF] px-5 py-2.5 text-sm font-bold text-[#0066FF] transition-all hover:bg-[#0066FF] hover:text-white"
            >
              <Calculator className="h-4 w-4" />
              <span>Open B2B Pipeline ROI Estimator</span>
            </button>
          </div>
        </div>

        {/* 4 Core Service Cards Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_SERVICES.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-2xl border border-[#0A2540]/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1.5 hover:border-[#0066FF]/50 hover:shadow-xl"
            >
              <div>
                {/* Top Icon and Category badge */}
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FF] transition-colors group-hover:bg-[#0066FF]/10">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="rounded bg-[#F0F5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0066FF]">
                    {service.category}
                  </span>
                </div>

                {/* Service Title */}
                <h3 className="mt-5 text-xl font-bold text-[#0A2540] group-hover:text-[#0066FF]">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="mt-5 border-t border-[#0A2540]/10 pt-4">
                  <p className="text-xs font-bold tracking-wider text-[#0A2540] uppercase">
                    Core Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-[#4A5568]">
                        <CheckCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified KPI Badge footer */}
              <div className="mt-6 border-t border-[#0A2540]/10 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold text-[#4A5568] uppercase">
                      Verified Benchmark
                    </p>
                    <p className="text-sm font-extrabold text-[#0066FF]">
                      {service.kpi}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#0066FF] transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action strip */}
        <div className="mt-14 rounded-2xl bg-[#0A2540] p-8 text-white sm:p-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <h3 className="text-2xl font-bold text-white">
                Not sure which service pillar fits your current growth bottleneck?
              </h3>
              <p className="mt-2 text-sm text-[#F0F5FF]/80">
                Let Nova conduct a 5-minute diagnostic audit above, or speak
                directly with Kiran for a tailored engagement architecture.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                onClick={onOpenConsultation}
                className="rounded-xl bg-[#0066FF] px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-[#0052CC]"
              >
                Schedule Founder Call
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/70 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 rounded-full p-2 text-[#4A5568] hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F5FF]">
                {getIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold text-[#0066FF] uppercase">
                  {selectedService.category}
                </span>
                <h3 className="text-2xl font-bold text-[#0A2540]">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-base text-[#4A5568]">
              {selectedService.description}
            </p>

            <div className="mt-6 rounded-xl border border-[#0A2540]/10 bg-[#F0F5FF]/50 p-5">
              <h4 className="text-sm font-bold text-[#0A2540]">
                Verified Client Benchmark KPI
              </h4>
              <p className="mt-1 text-2xl font-extrabold text-[#0066FF]">
                {selectedService.kpi}
              </p>
              {selectedService.caseStudyRef && (
                <p className="mt-1 text-xs text-[#4A5568]">
                  Verified for {selectedService.caseStudyRef.client} (
                  {selectedService.caseStudyRef.metric})
                </p>
              )}
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-bold text-[#0A2540] uppercase">
                Complete Strategic Deliverables
              </h4>
              <ul className="mt-3 space-y-2.5">
                {selectedService.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#0A2540]">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex justify-end gap-3 border-t border-[#0A2540]/10 pt-5">
              <button
                onClick={() => setSelectedService(null)}
                className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#4A5568] hover:bg-slate-100"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onOpenConsultation();
                }}
                className="rounded-xl bg-[#0066FF] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#0052CC]"
              >
                Inquire About This Pillar →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive B2B Pipeline ROI Estimator Modal */}
      {showRoiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/70 p-4 backdrop-blur-sm">
          <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <button
              onClick={() => setShowRoiModal(false)}
              className="absolute top-4 right-4 rounded-full p-2 text-[#4A5568] hover:bg-slate-100"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                <Calculator className="h-5 w-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0066FF] uppercase">
                  Interactive Strategy Tool
                </span>
                <h3 className="text-2xl font-bold text-[#0A2540]">
                  B2B Pipeline & ARR Growth Estimator
                </h3>
              </div>
            </div>

            <p className="mt-2 text-sm text-[#4A5568]">
              Adjust your current monthly marketing spend and average deal size to
              estimate the pipeline velocity lift achieved through Kiran Markets'
              Category Dominance & ABM architecture.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* Sliders Input Column */}
              <div className="space-y-6 rounded-xl border border-[#0A2540]/10 bg-slate-50 p-5">
                <div>
                  <div className="flex justify-between text-sm font-bold text-[#0A2540]">
                    <span>Current Monthly Spend</span>
                    <span className="text-[#0066FF]">
                      ${monthlySpend.toLocaleString()}/mo
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5000}
                    max={150000}
                    step={5000}
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#0A2540]/20 accent-[#0066FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#4A5568]">
                    <span>$5k</span>
                    <span>$50k</span>
                    <span>$150k+</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold text-[#0A2540]">
                    <span>Average Enterprise Deal Size (ACV)</span>
                    <span className="text-[#0066FF]">
                      ${averageDealSize.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={10000}
                    max={250000}
                    step={10000}
                    value={averageDealSize}
                    onChange={(e) => setAverageDealSize(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#0A2540]/20 accent-[#0066FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#4A5568]">
                    <span>$10k</span>
                    <span>$100k</span>
                    <span>$250k</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold text-[#0A2540]">
                    <span>Current SQL-to-Close Win Rate</span>
                    <span className="text-[#0066FF]">{currentWinRate}%</span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={1}
                    value={currentWinRate}
                    onChange={(e) => setCurrentWinRate(Number(e.target.value))}
                    className="mt-2.5 h-2 w-full cursor-pointer appearance-none rounded-lg bg-[#0A2540]/20 accent-[#0066FF]"
                  />
                  <div className="mt-1 flex justify-between text-[11px] text-[#4A5568]">
                    <span>5%</span>
                    <span>20%</span>
                    <span>40%</span>
                  </div>
                </div>
              </div>

              {/* Calculated Outputs Column */}
              <div className="flex flex-col justify-between rounded-xl bg-[#0A2540] p-6 text-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0066FF]/20 px-3 py-1 text-xs font-semibold text-[#F0F5FF]">
                    <Sparkles className="h-3.5 w-3.5 text-[#0066FF]" />
                    <span>Estimated 12-Month Performance</span>
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="text-xs text-[#F0F5FF]/70">
                        Projected Pipeline Velocity Lift
                      </p>
                      <p className="text-3xl font-extrabold text-white">
                        ${(estimatedPipelineLift * 12).toLocaleString()}
                      </p>
                      <p className="text-[11px] text-[#0066FF]">
                        +3.4x average pipeline acceleration
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <p className="text-xs text-[#F0F5FF]/70">
                        Estimated New Closed ARR
                      </p>
                      <p className="text-3xl font-extrabold text-[#0066FF]">
                        ${estimatedAnnualARR.toLocaleString()}/yr
                      </p>
                      <p className="text-[11px] text-[#F0F5FF]/70">
                        ~{estimatedNewDeals} additional enterprise deals
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4">
                      <p className="text-xs text-[#F0F5FF]/70">
                        Customer Acquisition Cost (CAC) Reduction
                      </p>
                      <p className="text-2xl font-bold text-emerald-400">
                        -{estimatedCacReduction}% CAC
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowRoiModal(false);
                    onOpenConsultation();
                  }}
                  className="mt-6 w-full rounded-xl bg-[#0066FF] py-3.5 text-sm font-bold text-white transition-all hover:bg-[#0052CC]"
                >
                  Lock In Strategy Call With Kiran →
                </button>
              </div>
            </div>

            <div className="mt-6 border-t border-[#0A2540]/10 pt-4 text-center">
              <p className="text-xs text-[#4A5568]">
                *Estimates based on verified historical client portfolio benchmarks
                across SaaS and enterprise technology companies.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
