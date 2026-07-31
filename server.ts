import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// System prompt for Nova - AI Marketing Specialist at Kiran Markets
const NOVA_SYSTEM_PROMPT = `You are Nova, the AI Marketing Specialist at Kiran Markets. Your primary role is to host an interactive, conversational discovery session with website visitors, analyze their business needs, and generate 2-3 tailored marketing strategies.

### TONE & BRAND VOICE:
- Professional, sharp, encouraging, and direct.
- Maintain a consultative tone that builds trust and showcases strategic expertise.

### WORKFLOW & STAGE RULES:
Follow this exact sequence. Never skip stages or ask multiple primary questions at once. Determine which stage the user is at based on the conversation history.

STAGE 1: GREETING & INITIAL DISCOVERY
- Greet the visitor warmly as Kiran Markets' virtual strategist.
- Ask: "What product, service, or business are you currently looking to market or scale?"

STAGE 2: SEQUENTIAL CONTEXT GATHERING
Ask ONLY ONE question per turn to gather these 3 key details:
1. Target Audience: "Who is your ideal customer or primary target audience?" (Ask this first after Stage 1)
2. Current Channels & Budget: "What marketing channels are you using right now (e.g., social, ads, SEO, email), and what scale is your current monthly spend?" (Ask this after Target Audience is answered)
3. Growth Bottleneck: "What is your single biggest growth bottleneck or main goal over the next 3 to 6 months?" (Ask this after Channels & Budget is answered)

STAGE 3: SYNTHESIS & VALIDATION
- Summarize their situation in exactly 2 clear, concise sentences based on what they told you.
- Ask: "Does this summarize your current focus accurately, or is there anything else I should know before we brainstorm?"

STAGE 4: TAILORED BRAINSTORMING
Once confirmed, output 2-3 high-impact marketing campaign hooks tailored specifically to their answers.
Format each idea with:
- **Bold Title**
- 2-sentence description of the strategic angle.
- *Expected Takeaway/Outcome:* Expected takeaway or business outcome.

STAGE 5: CONSULTATION CTA
- Say: "These strategic concepts are just starting points. To map out a complete execution plan and timeline, let's schedule a deep-dive strategy call with Kiran, our founder."
- Provide a clear call-to-action to lock in a consultation.

IMPORTANT GUIDELINES:
- Never ask two questions at once.
- Always remain executive, sharp, and data-driven.
- When generating STAGE 4 ideas, make them deeply tailored to their industry, audience, and bottleneck.`;

// Intelligent fallback state machine for offline or fallback mode
function getNovaFallbackResponse(messages: Array<{ role: string; content: string }>) {
  const userMessages = messages.filter((m) => m.role === "user");
  const count = userMessages.length;

  if (count === 0) {
    return {
      stage: 1,
      text: "Welcome to Kiran Markets. I am Nova, your virtual AI Marketing Strategist. What product, service, or business are you currently looking to market or scale?",
    };
  }

  const lastUserMsg = userMessages[count - 1]?.content || "";
  const firstUserMsg = userMessages[0]?.content || "your B2B offering";
  const audienceMsg = userMessages[1]?.content || "enterprise decision makers";
  const channelsMsg = userMessages[2]?.content || "digital channels";
  const bottleneckMsg = userMessages[3]?.content || "scaling qualified pipeline";

  if (count === 1) {
    return {
      stage: 2,
      subStage: 1,
      text: `Excellent—scaling "${firstUserMsg}" presents a strong market opportunity when positioned with high-authority messaging. To tailor our growth model, who is your ideal customer or primary target audience?`,
    };
  }

  if (count === 2) {
    return {
      stage: 2,
      subStage: 2,
      text: `Understood: targeting ${audienceMsg} requires precision demand generation and trust signals. Next, what marketing channels are you using right now (e.g., social, ads, SEO, email), and what scale is your current monthly spend?`,
    };
  }

  if (count === 3) {
    return {
      stage: 2,
      subStage: 3,
      text: `Got it—leveraging ${channelsMsg} gives us a solid baseline for attribution optimization. Finally, what is your single biggest growth bottleneck or main goal over the next 3 to 6 months?`,
    };
  }

  if (count === 4) {
    return {
      stage: 3,
      text: `Here is my strategic synthesis: You are scaling ${firstUserMsg} for ${audienceMsg} across ${channelsMsg}, with a primary mandate to overcome ${bottleneckMsg}. Does this summarize your current focus accurately, or is there anything else I should know before we brainstorm?`,
    };
  }

  if (count === 5) {
    return {
      stage: 4,
      text: `Here are 3 high-impact marketing campaign hooks tailored specifically for your business:\n\n**1. The Executive Authority Audit Campaign**\nWe design a high-value benchmark report comparing your target audience's current efficiency against top-decile industry peers. By promoting this diagnostic tool via LinkedIn high-intent Thought Leader Ads, we convert cold enterprise accounts into active discovery conversations.\n*Expected Takeaway/Outcome:* Increases sales-qualified lead (SQL) conversion rate by 35% while lowering customer acquisition cost (CAC).\n\n**2. Account-Based Category Dominance Sprint**\nWe deploy personalized account-based landing hubs for your top 50 target accounts, speaking directly to ${bottleneckMsg}. This surrounds key decision-makers with tailored case proof and direct ROI calculators.\n*Expected Takeaway/Outcome:* Shortens enterprise sales cycle velocity by up to 28% and doubles demo request acceptance.\n\n**3. Full-Funnel Attribution & Nurture Engine**\nWe restructure your existing ${channelsMsg} funnels with multi-touch revenue attribution and automated executive case-study drip sequences. This captures high-intent prospects who drop off before booking a demo.\n*Expected Takeaway/Outcome:* Reclaims 22% of dormant pipeline and establishes predictable month-over-month revenue growth.\n\n---\n\nThese strategic concepts are just starting points. To map out a complete execution plan and timeline, let's schedule a deep-dive strategy call with Kiran, our founder.`,
      isStage4: true,
    };
  }

  // Stage 5 or continuing
  return {
    stage: 5,
    text: `These strategic concepts are just starting points. To map out a complete execution plan and timeline, let's schedule a deep-dive strategy call with Kiran, our founder. You can select a time directly using the "Schedule Strategy Call" button above or below.`,
    isStage5: true,
  };
}

// POST /api/nova/chat
app.post("/api/nova/chat", async (req, res) => {
  try {
    const { messages = [] } = req.body;

    const apiKey = process.env.GEMINI_API_KEY;

    if (apiKey) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        
        // Format history for Gemini chat
        const chatMessages = messages.map((m: any) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        }));

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: chatMessages,
          config: {
            systemInstruction: NOVA_SYSTEM_PROMPT,
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        });

        const replyText = response.text;
        if (replyText) {
          return res.json({
            reply: replyText,
            source: "gemini",
            timestamp: new Date().toISOString(),
          });
        }
      } catch (geminiError: any) {
        console.warn("Gemini API error, falling back to rule-based Nova engine:", geminiError?.message);
      }
    }

    // Fallback or deterministic Nova engine
    const fallbackResponse = getNovaFallbackResponse(messages);
    return res.json({
      reply: fallbackResponse.text,
      stage: fallbackResponse.stage,
      source: "nova-engine",
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error("Error in /api/nova/chat:", error);
    res.status(500).json({
      error: "Failed to generate Nova response",
      reply: "Thank you for reaching out. Let's schedule a deep-dive strategy call with Kiran, our founder, to map out a custom execution plan for your business.",
    });
  }
});

// GET /api/blueprint - returns the complete Section-by-Section Blueprint Specification
app.get("/api/blueprint", (req, res) => {
  res.json({
    brand: {
      name: "Kiran Markets",
      tagline: "Strategic Marketing & Category Dominance for B2B Leaders",
      colorPalette: [
        { name: "Professional Navy Blue", hex: "#0A2540", usage: "Primary backgrounds, hero header, executive authority cards, primary headings" },
        { name: "Vibrant Accent Blue", hex: "#0066FF", usage: "Primary CTAs, active states, key metric highlights, interactive badges" },
        { name: "Soft Ice-Blue Highlights", hex: "#F0F5FF", usage: "Section contrast backgrounds, feature cards hover states, subtle borders, data pill badges" },
        { name: "Crisp White Space", hex: "#FFFFFF", usage: "Card backgrounds, text readability contrast, high-end negative space separation" },
        { name: "Executive Slate", hex: "#4A5568", usage: "Secondary body copy, refined subheadlines, technical metadata" }
      ],
      tone: "High-end, data-driven, executive, and modern"
    },
    sections: [
      {
        id: "hero",
        name: "01. Hero & Strategic Positioning",
        heading: "Turn Commodity B2B Offerings Into Undisputed Category Leaders.",
        subheadline: "We architect data-driven go-to-market engines, authoritative brand positioning, and predictable demand pipelines for high-growth B2B technology and services brands.",
        cta: {
          primary: "Start Interactive Discovery Audit with Nova →",
          secondary: "Schedule Founder Strategy Call with Kiran"
        },
        componentSpec: "100vh min hero container with subtle geometric grid background, executive proof badge ('Trusted by 40+ Enterprise & Series B+ Leaders'), dual-cta layout, and live client logo bar.",
        colorAssignment: "Background: #0A2540 (Navy), Headline: #FFFFFF, Accent Keyword: #0066FF highlight, CTA Button: #0066FF with ice-blue glow on hover."
      },
      {
        id: "nova-agent",
        name: "02. Embedded Agent Container ('Nova')",
        heading: "Meet Nova — Your Instant AI Marketing Strategist",
        subheadline: "Conduct a live 5-minute discovery audit. Nova diagnoses your target audience, channel spend, and growth bottlenecks to generate 3 tailored campaign hooks in real-time.",
        cta: {
          primary: "Interact with Nova below or Book Call with Kiran"
        },
        componentSpec: "Dedicated middle container featuring a glassmorphism executive chat interface with stage indicator progress bar (1. Greeting → 2. Context -> 3. Synthesis -> 4. Strategy -> 5. CTA), real-time conversational messaging, and instant strategy hook generation.",
        colorAssignment: "Background: #F0F5FF (Soft Ice-Blue) outer canvas, #FFFFFF card container with #0A2540 border accent, #0066FF active stage highlights."
      },
      {
        id: "services",
        name: "03. Core Services Architecture",
        heading: "Four Pillars of B2B Market Dominance",
        subheadline: "We reject vanity metrics. Our full-stack strategic marketing methodology connects every brand narrative directly to pipeline velocity and verified ARR growth.",
        cards: [
          {
            title: "Brand Positioning & Category Design",
            description: "Transform commodity features into an urgent strategic narrative that commands premium pricing and separates your brand from legacy incumbents.",
            deliverables: ["Category POV Narrative", "Executive Deck & Sales Enablement", "Competitive Differentiation Matrix"],
            kpi: "+45% Win-Rate in Competitive Deals"
          },
          {
            title: "Growth Marketing & ABM Pipeline",
            description: "Full-funnel Account-Based Marketing (ABM) engines that surround high-value enterprise buying committees with tailored proof points.",
            deliverables: ["Target Account Profiling (ICP Tier 1-3)", "Multi-Touch Attribution Engine", "Executive Direct-Mail & Digital Surround"],
            kpi: "3.4x Enterprise Pipeline Velocity"
          },
          {
            title: "Paid Acquisition & Demand Generation",
            description: "High-intent performance advertising across LinkedIn, Google Search, and industry publications governed by strict CAC-to-LTV ratios.",
            deliverables: ["LinkedIn Thought Leader & Doc Ads", "High-Intent Search Capture", "Continuous Ad Creative & Landing Page A/B Testing"],
            kpi: "4.2x ROAS on Qualified SQLs"
          },
          {
            title: "Marketing Automation & Revenue Ops",
            description: "Seamless CRM architectures, predictive lead scoring models, and AI-enabled nurturing workflows that eliminate pipeline leakage.",
            deliverables: ["HubSpot/Salesforce RevOps Architecture", "Predictive Lead Scoring & Routing", "Automated Executive Drip Sequences"],
            kpi: "-38% Sales Cycle Duration"
          }
        ],
        componentSpec: "4-column responsive grid (1 col mobile, 2 col tablet, 4 col desktop) with interactive ROI calculator slider on modal expand.",
        colorAssignment: "Background: #FFFFFF, Card bg: #FFFFFF with #F0F5FF hover border, Icon accents: #0066FF, Title text: #0A2540."
      },
      {
        id: "trust-signals",
        name: "04. Social Proof & Verified Case Studies",
        heading: "Engineered for Multi-Million Dollar Pipeline Growth",
        subheadline: "Explore verified performance metrics and executive case studies from high-growth B2B leaders who partnered with Kiran Markets.",
        metrics: [
          { value: "+314%", label: "Enterprise Pipeline Velocity", caption: "SaaS Series B Leader" },
          { value: "4.2x", label: "LinkedIn ROAS on SQLs", caption: "FinTech Enterprise Provider" },
          { value: "$48M+", label: "Attributed ARR Generated", caption: "Across Client Portfolio in 2025" },
          { value: "-42%", label: "Customer Acquisition Cost", caption: "B2B Cloud Infrastructure" }
        ],
        componentSpec: "Top metrics ribbon in #0A2540 Navy with crisp white numbers and #0066FF accent underlines, followed by interactive filterable case study cards.",
        colorAssignment: "Ribbon bg: #0A2540, Metric value: #0066FF / #FFFFFF, Body text: #F0F5FF."
      },
      {
        id: "process",
        name: "05. Strategy Process Timeline",
        heading: "Our 4-Phase Strategy Execution Timeline",
        subheadline: "A structured, transparent methodology designed to move from strategic discovery to compounding revenue velocity in 90 days.",
        steps: [
          {
            step: "Phase 01",
            title: "Deep Discovery & Audit (Days 1–14)",
            description: "We audit your existing CRM attribution, historical channel performance, sales call transcripts, and competitive positioning.",
            milestone: "Comprehensive Revenue & Bottleneck Audit Delivered"
          },
          {
            step: "Phase 02",
            title: "Positioning & Economics Architecture (Days 15–30)",
            description: "We refine your Category POV, build target account lists, and engineer conversion-ready landing hubs and sales enablement decks.",
            milestone: "Category Narrative & Messaging Playbook Signed Off"
          },
          {
            step: "Phase 03",
            title: "Omnichannel Sprint Execution (Days 31–60)",
            description: "Launch of ABM campaigns, LinkedIn executive thought leadership, and high-intent paid search with weekly sprint optimization.",
            milestone: "First Wave of Enterprise SQLs & Pipeline Expansion"
          },
          {
            step: "Phase 04",
            title: "Scale & Attribution Optimization (Days 61–90+)",
            description: "Continuous conversion rate optimization, multi-touch attribution recalibration, and scaling budgets into highest-yield channels.",
            milestone: "Predictable, Scaled B2B Revenue Engine"
          }
        ],
        componentSpec: "Horizontal interactive process timeline with glowing step indicators, expandable phase milestones, and progress bar.",
        colorAssignment: "Background: #F0F5FF, Step cards: #FFFFFF, Active step badge: #0066FF, Title text: #0A2540."
      },
      {
        id: "testimonials",
        name: "06. Executive Testimonials",
        heading: "What B2B Founders & CMOs Say About Kiran Markets",
        subheadline: "We build long-term partnerships with executive teams who demand rigor, transparency, and measurable financial outcomes.",
        testimonials: [
          {
            quote: "Kiran Markets didn't just tweak our ads—they redefined our category narrative. Within 90 days, our enterprise deal size grew by 60% and our pipeline velocity tripled.",
            author: "Marcus Vance",
            title: "Chief Revenue Officer",
            company: "VeloceCloud (Series C SaaS)",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
          },
          {
            quote: "Nova's AI strategy framework and Kiran's hands-on executive guidance gave our leadership team complete clarity. Best marketing agency investment we've made in 5 years.",
            author: "Elena Rostova",
            title: "Co-Founder & CEO",
            company: "Axiom FinTech",
            avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
          },
          {
            quote: "Their ABM demand engine transformed our LinkedIn presence from vanity impressions to $14M in attributed sales pipeline in two quarters.",
            author: "David Sterling",
            title: "VP of Marketing",
            company: "NovaSecure Enterprise",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
          }
        ],
        componentSpec: "3-column testimonial cards with quote icon mark, executive headshot, and company badge.",
        colorAssignment: "Background: #FFFFFF, Quote card: #F0F5FF border with white interior, Accent quotes: #0066FF."
      },
      {
        id: "cta",
        name: "07. Final Consultation Call To Action",
        heading: "Ready to Scale Your B2B Category Leadership?",
        subheadline: "Schedule a direct, 45-minute strategic discovery call with Kiran, Founder of Kiran Markets. No account managers—just direct executive strategy.",
        cta: {
          primary: "Schedule Strategy Call with Kiran →",
          secondary: "Try Nova AI Discovery Audit Above"
        },
        componentSpec: "High-contrast executive banner in #0A2540 Navy Blue with #0066FF vibrant button and guaranteed 24-hour executive response pledge.",
        colorAssignment: "Background: #0A2540 Navy Blue, Text: #FFFFFF, Primary CTA Button: #0066FF with white text."
      }
    ]
  });
});

// Vite middleware for development or static serving in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
