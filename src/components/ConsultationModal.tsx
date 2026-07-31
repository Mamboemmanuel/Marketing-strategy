import React, { useState } from "react";
import {
  X,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  User,
  Mail,
  Building2,
  Globe,
  ArrowRight,
} from "lucide-react";
import { StrategyCallFormData } from "../types";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState<StrategyCallFormData>({
    fullName: "",
    email: "",
    company: "",
    website: "",
    monthlySpend: "$25k - $50k / month",
    primaryGoal: "Category Dominance & Positioning",
    preferredDate: "",
    preferredTime: "10:00 AM EST",
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/80 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-2 text-[#4A5568] hover:bg-slate-100"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066FF] text-white">
                <Calendar className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#0066FF] uppercase">
                  Direct Founder Engagement
                </span>
                <h3 className="text-2xl font-bold text-[#0A2540]">
                  Schedule Strategy Call With Kiran
                </h3>
              </div>
            </div>

            <p className="mt-2 text-sm text-[#4A5568]">
              No junior account managers or generic sales reps. You will meet
              directly with Kiran, Founder of Kiran Markets, to evaluate your
              current GTM architecture and growth bottlenecks.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Full Name *
                  </label>
                  <div className="relative mt-1">
                    <User className="absolute top-3 left-3 h-4 w-4 text-[#4A5568]/50" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Elena Rostova"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Work Email *
                  </label>
                  <div className="relative mt-1">
                    <Mail className="absolute top-3 left-3 h-4 w-4 text-[#4A5568]/50" />
                    <input
                      type="email"
                      required
                      placeholder="e.g. elena@axiomfintech.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Company Name *
                  </label>
                  <div className="relative mt-1">
                    <Building2 className="absolute top-3 left-3 h-4 w-4 text-[#4A5568]/50" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. Axiom FinTech"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Company Website
                  </label>
                  <div className="relative mt-1">
                    <Globe className="absolute top-3 left-3 h-4 w-4 text-[#4A5568]/50" />
                    <input
                      type="text"
                      placeholder="e.g. axiomfintech.com"
                      value={formData.website}
                      onChange={(e) =>
                        setFormData({ ...formData, website: e.target.value })
                      }
                      className="w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 py-2.5 pr-3 pl-9 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Current Monthly Ad/Growth Spend
                  </label>
                  <select
                    value={formData.monthlySpend}
                    onChange={(e) =>
                      setFormData({ ...formData, monthlySpend: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 px-3 py-2.5 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none"
                  >
                    <option value="Under $15k / month">Under $15k / month</option>
                    <option value="$15k - $25k / month">$15k - $25k / month</option>
                    <option value="$25k - $50k / month">$25k - $50k / month</option>
                    <option value="$50k - $100k+ / month">$50k - $100k+ / month</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Primary 90-Day Focus
                  </label>
                  <select
                    value={formData.primaryGoal}
                    onChange={(e) =>
                      setFormData({ ...formData, primaryGoal: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 px-3 py-2.5 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none"
                  >
                    <option value="Category Dominance & Positioning">
                      Category Dominance & Positioning
                    </option>
                    <option value="Enterprise ABM Pipeline Velocity">
                      Enterprise ABM Pipeline Velocity
                    </option>
                    <option value="LinkedIn ROAS & Demand Gen">
                      LinkedIn ROAS & Demand Gen
                    </option>
                    <option value="RevOps & Marketing Automation">
                      RevOps & Marketing Automation
                    </option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Preferred Consultation Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredDate: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 px-3 py-2.5 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0A2540] uppercase">
                    Preferred Time (EST)
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredTime: e.target.value,
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#0A2540]/20 bg-slate-50 px-3 py-2.5 text-sm text-[#0A2540] focus:border-[#0066FF] focus:bg-white focus:outline-none"
                  >
                    <option value="09:00 AM EST">09:00 AM EST</option>
                    <option value="10:00 AM EST">10:00 AM EST</option>
                    <option value="02:00 PM EST">02:00 PM EST</option>
                    <option value="04:00 PM EST">04:00 PM EST</option>
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-[#0066FF]/20 bg-[#F0F5FF] p-4 text-xs text-[#0A2540]">
                <div className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0066FF]" />
                  <div>
                    <p className="font-bold">24-Hour Founder Pledge</p>
                    <p className="mt-0.5 text-[#4A5568]">
                      Kiran will review your website and current positioning
                      prior to the call. We guarantee zero high-pressure sales
                      tactics.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#4A5568] hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0066FF] px-7 py-3 text-sm font-bold text-white transition-all hover:bg-[#0052CC]"
                >
                  <span>Confirm Strategy Session</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-[#0A2540]">
              Strategy Consultation Confirmed
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#4A5568]">
              Thank you,{" "}
              <span className="font-bold text-[#0A2540]">
                {formData.fullName || "Executive Leader"}
              </span>
              . An invitation has been reserved for{" "}
              <span className="font-bold text-[#0066FF]">
                {formData.preferredDate || "your preferred date"} at{" "}
                {formData.preferredTime}
              </span>
              .
            </p>

            <div className="mx-auto mt-6 max-w-md rounded-xl border border-[#0A2540]/10 bg-slate-50 p-4 text-left text-xs text-[#4A5568]">
              <p className="font-bold text-[#0A2540]">Next Steps:</p>
              <ul className="mt-2 space-y-1.5 list-disc pl-4">
                <li>
                  Check your inbox at <strong>{formData.email}</strong> for a
                  calendar invite.
                </li>
                <li>
                  Kiran will conduct an initial review of{" "}
                  <strong>{formData.company || "your company"}</strong> before our
                  meeting.
                </li>
                <li>
                  If you haven't yet, complete your 5-stage discovery audit with
                  Nova on the homepage!
                </li>
              </ul>
            </div>

            <button
              onClick={handleReset}
              className="mt-8 rounded-xl bg-[#0A2540] px-8 py-3 text-sm font-bold text-white hover:bg-[#0066FF]"
            >
              Return to Kiran Markets Homepage
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
