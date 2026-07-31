import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Send,
  RefreshCw,
  Calendar,
  CheckCircle2,
  Bot,
  User,
  Zap,
  ArrowRight,
} from "lucide-react";
import { NovaMessage } from "../types";

interface NovaAgentContainerProps {
  onOpenConsultation: () => void;
}

const STAGE_LABELS = [
  "1. Initial Discovery",
  "2. Target & Budget",
  "3. Strategic Synthesis",
  "4. Campaign Hooks",
  "5. Founder Execution Call",
];

const QUICK_SUGGESTIONS: Record<number, string[]> = {
  1: [
    "Enterprise AI Compliance Platform ($120k ACV)",
    "B2B FinTech Payments Infrastructure",
    "Series B SaaS DevOps Automation Tool",
    "Executive IT Cybersecurity Consulting",
  ],
  2: [
    "Enterprise CTOs & VP of Engineering",
    "CFOs & Financial Operations Leaders",
    "Chief Marketing Officers at Series B+ SaaS",
    "VP of Sales & Revenue Ops Leaders",
  ],
  3: [
    "LinkedIn Ads + SEO, currently $15k/month spend",
    "ABM + High-Intent Search Ads, $35k/month spend",
    "Inbound SEO & Events, $10k/month spend",
    "LinkedIn Thought Leader Ads, $25k/month spend",
  ],
  4: [
    "Shorten enterprise sales cycles from 6 months to 3 months",
    "Lower Customer Acquisition Cost (CAC) by 35%",
    "Double qualified demo requests from Fortune 1000 accounts",
    "Build a predictable multi-touch attribution engine",
  ],
  5: [
    "Yes, that summary is 100% accurate. Let's brainstorm!",
    "Accurate! Give me tailored marketing campaign hooks.",
  ],
};

export const NovaAgentContainer: React.FC<NovaAgentContainerProps> = ({
  onOpenConsultation,
}) => {
  const [messages, setMessages] = useState<NovaMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      content:
        "Welcome to Kiran Markets. I am Nova, your virtual AI Marketing Strategist. What product, service, or business are you currently looking to market or scale?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      stage: 1,
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [userStepCount, setUserStepCount] = useState<number>(0);
  const [apiSource, setApiSource] = useState<"gemini" | "nova-engine">("nova-engine");

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Determine stage based on user turn count
  const calculateStage = (turnCount: number) => {
    if (turnCount === 0) return 1;
    if (turnCount >= 1 && turnCount <= 3) return 2;
    if (turnCount === 4) return 3;
    if (turnCount === 5) return 4;
    return 5;
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const newUserMessage: NovaMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const nextUserStepCount = userStepCount + 1;
    setUserStepCount(nextUserStepCount);
    const nextStage = calculateStage(nextUserStepCount);
    setCurrentStage(nextStage);

    const newHistory = [...messages, newUserMessage];
    setMessages(newHistory);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/nova/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setApiSource(data.source || "nova-engine");
        setMessages((prev) => [
          ...prev,
          {
            id: `assistant-${Date.now()}`,
            role: "assistant",
            content: data.reply,
            timestamp: new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            }),
            stage: nextStage,
            isStage4: nextUserStepCount === 5,
            isStage5: nextUserStepCount >= 6,
          },
        ]);
      } else {
        throw new Error("Server response error");
      }
    } catch (err) {
      // Offline fallback state machine
      console.warn("Using offline fallback for Nova chat");
      let fallbackReply = "";
      if (nextUserStepCount === 1) {
        fallbackReply = `Excellent—scaling "${text}" presents a strong market opportunity when positioned with high-authority messaging. To tailor our growth model, who is your ideal customer or primary target audience?`;
      } else if (nextUserStepCount === 2) {
        fallbackReply = `Understood: targeting ${text} requires precision demand generation and trust signals. Next, what marketing channels are you using right now (e.g., social, ads, SEO, email), and what scale is your current monthly spend?`;
      } else if (nextUserStepCount === 3) {
        fallbackReply = `Got it—leveraging ${text} gives us a solid baseline for attribution optimization. Finally, what is your single biggest growth bottleneck or main goal over the next 3 to 6 months?`;
      } else if (nextUserStepCount === 4) {
        const product = messages.find((m) => m.role === "user")?.content || "your offering";
        fallbackReply = `Here is my strategic synthesis: You are scaling ${product} across digital channels, with a primary mandate to overcome ${text}. Does this summarize your current focus accurately, or is there anything else I should know before we brainstorm?`;
      } else if (nextUserStepCount === 5) {
        fallbackReply = `Here are 3 high-impact marketing campaign hooks tailored specifically for your business:\n\n**1. The Executive Authority Audit Campaign**\nWe design a high-value benchmark report comparing your target audience's current efficiency against top-decile industry peers. By promoting this diagnostic tool via LinkedIn high-intent Thought Leader Ads, we convert cold enterprise accounts into active discovery conversations.\n*Expected Takeaway/Outcome:* Increases sales-qualified lead (SQL) conversion rate by 35% while lowering customer acquisition cost (CAC).\n\n**2. Account-Based Category Dominance Sprint**\nWe deploy personalized account-based landing hubs for your top 50 target accounts, speaking directly to your core bottlenecks. This surrounds key decision-makers with tailored case proof and direct ROI calculators.\n*Expected Takeaway/Outcome:* Shortens enterprise sales cycle velocity by up to 28% and doubles demo request acceptance.\n\n**3. Full-Funnel Attribution & Nurture Engine**\nWe restructure your existing funnels with multi-touch revenue attribution and automated executive case-study drip sequences. This captures high-intent prospects who drop off before booking a demo.\n*Expected Takeaway/Outcome:* Reclaims 22% of dormant pipeline and establishes predictable month-over-month revenue growth.\n\n---\n\nThese strategic concepts are just starting points. To map out a complete execution plan and timeline, let's schedule a deep-dive strategy call with Kiran, our founder.`;
      } else {
        fallbackReply = `These strategic concepts are just starting points. To map out a complete execution plan and timeline, let's schedule a deep-dive strategy call with Kiran, our founder. Click the button below to reserve your consultation.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-fallback-${Date.now()}`,
          role: "assistant",
          content: fallbackReply,
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          stage: nextStage,
          isStage4: nextUserStepCount === 5,
          isStage5: nextUserStepCount >= 6,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSession = () => {
    setUserStepCount(0);
    setCurrentStage(1);
    setMessages([
      {
        id: "init-1",
        role: "assistant",
        content:
          "Welcome to Kiran Markets. I am Nova, your virtual AI Marketing Strategist. What product, service, or business are you currently looking to market or scale?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        stage: 1,
      },
    ]);
  };

  return (
    <section id="nova-agent" className="bg-[#F0F5FF] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0066FF]/20 bg-[#0066FF]/10 px-3.5 py-1 text-xs font-bold tracking-wide text-[#0066FF] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#0066FF]" />
            <span>Embedded AI Marketing Strategist</span>
            <span className="ml-1 rounded bg-[#0066FF] px-1.5 py-0.5 text-[9px] text-white">
              Nova v2.4
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl">
            Meet Nova — Your Instant B2B Discovery Auditor
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#4A5568]">
            Experience a live 5-stage strategic audit. Nova analyzes your target
            audience, current channels, and growth bottlenecks to output 3 tailored
            marketing campaign hooks in real-time.
          </p>
        </div>

        {/* 5-Stage Visual Progress Bar */}
        <div className="mb-6 rounded-xl border border-[#0A2540]/10 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold text-[#0A2540]">
            <span>Strategy Discovery Audit Workflow</span>
            <span className="text-[#0066FF]">
              Stage {currentStage} of 5: {STAGE_LABELS[currentStage - 1]}
            </span>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
            {STAGE_LABELS.map((label, idx) => {
              const stageNum = idx + 1;
              const isCompleted = currentStage > stageNum;
              const isCurrent = currentStage === stageNum;
              return (
                <div key={idx} className="flex flex-col items-center">
                  <div
                    className={`h-2 w-full rounded-full transition-all ${
                      isCompleted || isCurrent
                        ? "bg-[#0066FF]"
                        : "bg-[#0A2540]/10"
                    }`}
                  ></div>
                  <span
                    className={`mt-1.5 text-[10px] sm:text-xs font-medium ${
                      isCurrent
                        ? "font-bold text-[#0066FF]"
                        : "text-[#4A5568]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Interface Window */}
        <div className="overflow-hidden rounded-2xl border border-[#0A2540]/15 bg-white shadow-xl">
          {/* Executive Window Header */}
          <div className="flex items-center justify-between border-b border-[#0A2540]/10 bg-[#0A2540] px-5 py-3.5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0066FF] text-white">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold tracking-wide text-white">
                  Nova — AI Strategist at Kiran Markets
                </h3>
                <p className="text-[11px] text-[#F0F5FF]/70">
                  Interactive B2B Discovery Session • Confidential
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-full bg-[#0066FF]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#F0F5FF] sm:inline-flex">
                <Zap className="h-3 w-3 text-[#0066FF]" />
                {apiSource === "gemini" ? "Live Gemini AI Mode" : "Nova Discovery Engine"}
              </span>

              <button
                onClick={handleResetSession}
                className="flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/15"
                title="Reset Discovery Audit"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Conversation Transcript */}
          <div className="max-h-[500px] min-h-[360px] space-y-4 overflow-y-auto p-5 sm:p-6 bg-slate-50/50">
            {messages.map((msg) => {
              const isAssistant = msg.role === "assistant";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {isAssistant && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A2540] text-white shadow-md">
                      <Bot className="h-4 w-4 text-[#0066FF]" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-5 py-4 text-sm sm:text-base leading-relaxed shadow-sm ${
                      isAssistant
                        ? "rounded-tl-none border border-[#0A2540]/10 bg-white text-[#0A2540]"
                        : "rounded-tr-none bg-[#0066FF] text-white font-medium"
                    }`}
                  >
                    <div className="whitespace-pre-line">
                      {/* Highlight Bold titles if present */}
                      {msg.content.split("\n\n").map((para, i) => (
                        <p key={i} className={i > 0 ? "mt-3" : ""}>
                          {para}
                        </p>
                      ))}
                    </div>

                    {/* Stage 4 or 5 Consultation CTA inline button */}
                    {(msg.isStage4 || msg.isStage5) && (
                      <div className="mt-5 border-t border-[#0A2540]/10 pt-4">
                        <button
                          onClick={onOpenConsultation}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A2540] px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#0066FF]"
                        >
                          <Calendar className="h-4 w-4 text-[#0066FF] group-hover:text-white" />
                          <span>Schedule Founder Strategy Call with Kiran →</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {!isAssistant && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0066FF] text-white shadow-md">
                      <User className="h-4 w-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A2540] text-white">
                  <Bot className="h-4 w-4 text-[#0066FF]" />
                </div>
                <div className="flex items-center gap-2 rounded-2xl rounded-tl-none border border-[#0A2540]/10 bg-white px-5 py-3 text-sm text-[#4A5568]">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#0066FF]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#0066FF] [animation-delay:0.2s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#0066FF] [animation-delay:0.4s]"></span>
                  <span className="ml-1 text-xs font-semibold text-[#0A2540]">
                    Nova is synthesizing strategic recommendations...
                  </span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggestions Bar for current stage */}
          {QUICK_SUGGESTIONS[userStepCount + 1] && !loading && (
            <div className="border-t border-[#0A2540]/10 bg-white px-5 py-3">
              <p className="mb-2 text-xs font-semibold text-[#4A5568]">
                ⚡ Click a quick B2B example or type your custom answer:
              </p>
              <div className="flex flex-wrap gap-2">
                {QUICK_SUGGESTIONS[userStepCount + 1].map((sugg, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(sugg)}
                    className="rounded-lg border border-[#0A2540]/15 bg-[#F0F5FF]/60 px-3 py-1.5 text-xs font-medium text-[#0A2540] transition-colors hover:border-[#0066FF] hover:bg-[#0066FF] hover:text-white"
                  >
                    {sugg}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Control Area */}
          <div className="border-t border-[#0A2540]/15 bg-white p-4 sm:p-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your answer to Nova's discovery question..."
                className="flex-1 rounded-xl border border-[#0A2540]/20 bg-[#F0F5FF]/30 px-4 py-3 text-sm text-[#0A2540] placeholder-[#4A5568]/60 focus:border-[#0066FF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0066FF]/20"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="flex items-center gap-2 rounded-xl bg-[#0066FF] px-5 py-3 text-sm font-bold text-white transition-all hover:bg-[#0052CC] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Send</span>
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#4A5568]">
              <span>
                🔒 Confidential Strategy Audit • Kiran Markets Executive Engine
              </span>
              <button
                onClick={onOpenConsultation}
                className="font-bold text-[#0066FF] underline hover:text-[#0A2540]"
              >
                Skip chat & book Founder Call →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
