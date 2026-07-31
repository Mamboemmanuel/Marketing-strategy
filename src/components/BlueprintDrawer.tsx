import React, { useState } from "react";
import {
  X,
  FileText,
  Palette,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Layout,
  ExternalLink,
} from "lucide-react";
import { COLOR_PALETTE, SECTION_BLUEPRINTS } from "../data/blueprintData";

interface BlueprintDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const BlueprintDrawer: React.FC<BlueprintDrawerProps> = ({
  isOpen,
  onClose,
  onScrollToSection,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"sections" | "colors" | "json">(
    "sections"
  );

  if (!isOpen) return null;

  const handleCopyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  const downloadJsonSpecification = () => {
    const spec = {
      agency: "Kiran Markets",
      colorPalette: COLOR_PALETTE,
      sectionBlueprints: SECTION_BLUEPRINTS,
    };
    const blob = new Blob([JSON.stringify(spec, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "kiran-markets-homepage-blueprint.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0A2540]/80 backdrop-blur-sm">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
        <div className="w-screen max-w-3xl bg-white shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#0A2540]/10 bg-[#0A2540] px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                <Layout className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">
                  Kiran Markets — Section-by-Section Homepage Blueprint
                </h2>
                <p className="text-xs text-[#F0F5FF]/75">
                  Complete Copywriting, Layout Architecture & Color Specification
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={downloadJsonSpecification}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
                title="Download JSON Spec"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export JSON</span>
              </button>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-[#0A2540]/10 bg-slate-50 px-6">
            <button
              onClick={() => setActiveTab("sections")}
              className={`border-b-2 px-4 py-3 text-sm font-bold transition-colors ${
                activeTab === "sections"
                  ? "border-[#0066FF] text-[#0066FF]"
                  : "border-transparent text-[#4A5568] hover:text-[#0A2540]"
              }`}
            >
              📐 7-Section Copy & UI Blueprint
            </button>
            <button
              onClick={() => setActiveTab("colors")}
              className={`border-b-2 px-4 py-3 text-sm font-bold transition-colors ${
                activeTab === "colors"
                  ? "border-[#0066FF] text-[#0066FF]"
                  : "border-transparent text-[#4A5568] hover:text-[#0A2540]"
              }`}
            >
              🎨 Brand Color Palette & Tokens
            </button>
            <button
              onClick={() => setActiveTab("json")}
              className={`border-b-2 px-4 py-3 text-sm font-bold transition-colors ${
                activeTab === "json"
                  ? "border-[#0066FF] text-[#0066FF]"
                  : "border-transparent text-[#4A5568] hover:text-[#0A2540]"
              }`}
            >
              {'{}'} Raw JSON Specification
            </button>
          </div>

          {/* Drawer Body content */}
          <div className="h-[calc(100vh-130px)] overflow-y-auto p-6">
            {/* TAB 1: 7-SECTION BLUEPRINTS */}
            {activeTab === "sections" && (
              <div className="space-y-8">
                <div className="rounded-xl border border-[#0066FF]/20 bg-[#F0F5FF] p-4 text-xs text-[#0A2540]">
                  <p className="font-bold">Executive Rationale:</p>
                  <p className="mt-1">
                    Every section below is live and interactive on the homepage.
                    Click "Jump to Live Section" on any card to scroll directly to
                    its rendered UI.
                  </p>
                </div>

                {SECTION_BLUEPRINTS.map((sec) => (
                  <div
                    key={sec.id}
                    className="rounded-2xl border border-[#0A2540]/15 bg-white p-6 shadow-sm transition-all hover:border-[#0066FF]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-[#0A2540] px-3 py-1 text-xs font-bold text-white">
                        {sec.name}
                      </span>
                      <button
                        onClick={() => {
                          onClose();
                          onScrollToSection(sec.id);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0066FF] hover:underline"
                      >
                        <span>Jump to Live Section</span>
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Headline */}
                    <div className="mt-4">
                      <p className="text-xs font-bold tracking-wider text-[#4A5568] uppercase">
                        Section Headline
                      </p>
                      <p className="mt-1 text-lg font-extrabold text-[#0A2540]">
                        "{sec.heading}"
                      </p>
                    </div>

                    {/* Subheadline */}
                    <div className="mt-4">
                      <p className="text-xs font-bold tracking-wider text-[#4A5568] uppercase">
                        Subheadline / Body Copy
                      </p>
                      <p className="mt-1 text-sm text-[#4A5568]">
                        "{sec.subheadline}"
                      </p>
                    </div>

                    {/* CTA Calls */}
                    {sec.cta && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <span className="rounded-lg bg-[#0066FF]/10 px-3 py-1 text-xs font-bold text-[#0066FF]">
                          Primary CTA: {sec.cta.primary}
                        </span>
                        {sec.cta.secondary && (
                          <span className="rounded-lg bg-[#F0F5FF] px-3 py-1 text-xs font-semibold text-[#0A2540]">
                            Secondary CTA: {sec.cta.secondary}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Component Specifications */}
                    <div className="mt-4 border-t border-[#0A2540]/10 pt-3">
                      <p className="text-xs font-bold tracking-wider text-[#0A2540] uppercase">
                        UI Component & Layout Specification
                      </p>
                      <p className="mt-1 text-xs text-[#4A5568]">
                        {sec.componentSpec}
                      </p>
                    </div>

                    {/* Color Token Assignment */}
                    <div className="mt-3">
                      <p className="text-xs font-bold tracking-wider text-[#0A2540] uppercase">
                        Color Assignment
                      </p>
                      <p className="mt-1 text-xs text-[#0066FF] font-semibold">
                        {sec.colorAssignment}
                      </p>
                    </div>

                    {/* Copy Rationale */}
                    {sec.copyRationale && (
                      <div className="mt-3 rounded-lg bg-slate-50 p-3 text-xs text-[#4A5568]">
                        <span className="font-bold text-[#0A2540]">
                          Why this works:{" "}
                        </span>
                        {sec.copyRationale}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* TAB 2: COLOR PALETTE */}
            {activeTab === "colors" && (
              <div className="space-y-6">
                <div className="rounded-xl border border-[#0A2540]/10 bg-slate-50 p-4">
                  <h3 className="text-sm font-bold text-[#0A2540]">
                    Kiran Markets Brand Color Specification
                  </h3>
                  <p className="mt-1 text-xs text-[#4A5568]">
                    Professional navy blue (#0A2540), vibrant accent blue (#0066FF),
                    soft ice-blue highlights (#F0F5FF), and crisp white space.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  {COLOR_PALETTE.map((token, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between rounded-xl border border-[#0A2540]/15 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="h-14 w-14 shrink-0 rounded-xl border border-black/10 shadow-inner"
                          style={{ backgroundColor: token.hex }}
                        />
                        <div>
                          <p className="text-base font-bold text-[#0A2540]">
                            {token.name}
                          </p>
                          <div className="mt-1 flex items-center gap-2">
                            <code className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-[#0066FF]">
                              {token.hex}
                            </code>
                            <button
                              onClick={() => handleCopyHex(token.hex)}
                              className="inline-flex items-center gap-1 text-xs text-[#4A5568] hover:text-[#0066FF]"
                            >
                              {copiedHex === token.hex ? (
                                <span className="flex items-center gap-1 text-emerald-600">
                                  <Check className="h-3 w-3" /> Copied
                                </span>
                              ) : (
                                <span className="flex items-center gap-1">
                                  <Copy className="h-3 w-3" /> Copy HEX
                                </span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 sm:mt-0 sm:max-w-xs">
                        <p className="text-xs font-semibold text-[#0A2540]">
                          Design Usage:
                        </p>
                        <p className="mt-1 text-xs text-[#4A5568]">
                          {token.usage}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: RAW JSON */}
            {activeTab === "json" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#0A2540]">
                    Full Structured Blueprint Output (JSON Format)
                  </p>
                  <button
                    onClick={downloadJsonSpecification}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0066FF] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0052CC]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download JSON File</span>
                  </button>
                </div>
                <pre className="overflow-x-auto rounded-xl bg-[#0A2540] p-4 font-mono text-xs leading-relaxed text-[#F0F5FF]">
                  {JSON.stringify(
                    {
                      agency: "Kiran Markets",
                      brandPalette: COLOR_PALETTE,
                      homepageBlueprint: SECTION_BLUEPRINTS,
                    },
                    null,
                    2
                  )}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
