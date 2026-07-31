import {
  ColorToken,
  SectionBlueprint,
  ServiceCardItem,
  MetricHighlight,
  CaseStudyItem,
  ProcessStep,
  TestimonialItem,
} from "../types";

export const COLOR_PALETTE: ColorToken[] = [
  {
    name: "Professional Navy Blue",
    hex: "#0A2540",
    usage: "Primary brand canvas, hero background, executive authority cards, primary typography contrast",
    tailwindClass: "bg-[#0A2540] text-white",
  },
  {
    name: "Vibrant Accent Blue",
    hex: "#0066FF",
    usage: "Primary CTA buttons, interactive highlights, key metric badges, active navigation indicators",
    tailwindClass: "bg-[#0066FF] text-white",
  },
  {
    name: "Soft Ice-Blue Highlights",
    hex: "#F0F5FF",
    usage: "Section contrast panels, card hover backgrounds, subtle borders, data badge pills",
    tailwindClass: "bg-[#F0F5FF] text-[#0A2540]",
  },
  {
    name: "Crisp White Space",
    hex: "#FFFFFF",
    usage: "Card backgrounds, clean negative space separation, reading typography background",
    tailwindClass: "bg-white text-[#0A2540]",
  },
  {
    name: "Executive Slate Grey",
    hex: "#4A5568",
    usage: "Secondary body copywriting, refined subheadlines, technical metadata and captions",
    tailwindClass: "text-[#4A5568]",
  },
];

export const SECTION_BLUEPRINTS: SectionBlueprint[] = [
  {
    id: "hero",
    name: "01. Hero & Strategic Positioning",
    heading: "Turn Commodity B2B Offerings Into Undisputed Category Leaders.",
    subheadline:
      "We architect data-driven go-to-market engines, authoritative brand positioning, and predictable demand pipelines for high-growth B2B technology and enterprise services brands.",
    cta: {
      primary: "Start Interactive Discovery Audit with Nova →",
      secondary: "Schedule Founder Strategy Call with Kiran",
    },
    componentSpec:
      "Full-width executive banner (min 85vh) with subtle geometric grid background, executive proof badge ('Trusted by 40+ Enterprise & Series B+ Leaders'), dual-CTA button block, and interactive client logo trust bar.",
    colorAssignment:
      "Background: #0A2540 (Professional Navy), Headline: #FFFFFF (Crisp White), Keyword Accent: #0066FF (Vibrant Blue), CTA Button: #0066FF with soft hover lift.",
    copyRationale:
      "Avoids generic marketing buzzwords. Immediately establishes enterprise authority, addresses category differentiation, and offers a low-friction interactive AI audit alongside a high-intent founder consultation.",
  },
  {
    id: "nova-agent",
    name: "02. Embedded Agent Container ('Nova')",
    heading: "Meet Nova — Your Instant AI Marketing Strategist",
    subheadline:
      "Conduct a live 5-minute discovery audit. Nova diagnoses your target audience, channel spend, and growth bottlenecks to generate 3 tailored campaign hooks in real-time.",
    cta: {
      primary: "Try Nova Below",
      secondary: "Book Founder Strategy Call",
    },
    componentSpec:
      "Dedicated middle section featuring an executive glassmorphic chat interface with a 5-Stage visual progress bar (1. Discovery → 2. Context → 3. Synthesis → 4. Brainstorming → 5. Consultation CTA), suggestion pills, and instant copyable strategic hooks.",
    colorAssignment:
      "Container Background: #F0F5FF (Soft Ice-Blue), Chat Interface Card: #FFFFFF with #0A2540 border accent, Active Stage Indicator: #0066FF, Assistant Bubbles: #F0F5FF.",
    copyRationale:
      "Demonstrates Kiran Markets' cutting-edge AI methodology. Instead of a passive contact form, visitors receive immediate value and strategic insights before booking a call.",
  },
  {
    id: "services",
    name: "03. Core Services Architecture",
    heading: "Four Pillars of B2B Market Dominance",
    subheadline:
      "We reject vanity metrics. Our full-stack strategic marketing methodology connects every brand narrative directly to pipeline velocity and verified ARR growth.",
    componentSpec:
      "4-column responsive layout (1 col mobile, 2 col tablet, 4 col desktop) with icon badges, structured deliverable checklists, verified KPI highlights, and an interactive ROI Calculator modal.",
    colorAssignment:
      "Section Background: #FFFFFF (Crisp White), Card Background: #FFFFFF with #F0F5FF hover highlight and #0066FF accent line, Text: #0A2540.",
    copyRationale:
      "Frames services as strategic growth pillars rather than tactical deliverables. Connects each service directly to executive financial metrics like win-rate, pipeline velocity, and CAC reduction.",
  },
  {
    id: "trust-signals",
    name: "04. Social Proof & Case Studies",
    heading: "Engineered for Multi-Million Dollar Pipeline Growth",
    subheadline:
      "Explore verified performance metrics and executive case studies from high-growth B2B leaders who partnered with Kiran Markets.",
    componentSpec:
      "Top metrics banner in #0A2540 Navy with crisp white numbers and #0066FF underlines, followed by filterable B2B Case Study cards (SaaS, FinTech, DeepTech, Enterprise Services).",
    colorAssignment:
      "Metrics Ribbon: #0A2540 Navy, Case Study Cards: #FFFFFF with #F0F5FF border, Metric Numbers: #0066FF / #FFFFFF.",
    copyRationale:
      "Proves agency competence with hard numbers (+314% Pipeline Velocity, 4.2x ROAS, $48M+ Attributed Revenue) rather than vague claims.",
  },
  {
    id: "process",
    name: "05. Strategy Process Timeline",
    heading: "Our 4-Phase Strategy Execution Timeline",
    subheadline:
      "A structured, transparent methodology designed to move from strategic discovery to compounding revenue velocity in 90 days.",
    componentSpec:
      "Horizontal/vertical interactive process timeline with glowing step badges (01 to 04), phase duration tags, and expandable milestone deliverables.",
    colorAssignment:
      "Section Background: #F0F5FF (Ice-Blue), Timeline Track: #0A2540/10, Active Badge: #0066FF, Card background: #FFFFFF.",
    copyRationale:
      "Eliminates client anxiety by mapping out the exact 90-day onboarding, audit, positioning, and scale roadmap.",
  },
  {
    id: "testimonials",
    name: "06. Executive Testimonials",
    heading: "What B2B Founders & CMOs Say About Kiran Markets",
    subheadline:
      "We build long-term partnerships with executive teams who demand rigor, transparency, and measurable financial outcomes.",
    componentSpec:
      "3-column executive quote cards with headshot avatars, company logo badges, and verified executive titles.",
    colorAssignment:
      "Background: #FFFFFF, Testimonial Card: #FFFFFF with subtle #F0F5FF shadow, Accent Quote Mark: #0066FF.",
    copyRationale:
      "Features C-level peer endorsements emphasizing founder-led strategy, revenue growth, and category leadership.",
  },
  {
    id: "cta",
    name: "07. Final Consultation Call To Action",
    heading: "Ready to Scale Your B2B Category Leadership?",
    subheadline:
      "Schedule a direct, 45-minute strategic discovery call with Kiran, Founder of Kiran Markets. No account managers—just direct executive strategy.",
    cta: {
      primary: "Schedule Strategy Call with Kiran →",
      secondary: "Try Nova AI Discovery Audit Above",
    },
    componentSpec:
      "High-contrast executive banner in #0A2540 Navy Blue with #0066FF vibrant button, 24-hour executive response pledge, and trust guarantees.",
    colorAssignment:
      "Background: #0A2540 Navy Blue, Headline: #FFFFFF, CTA Button: #0066FF with white text and hover glow.",
    copyRationale:
      "Highlights direct access to the agency founder (Kiran), overcoming the common B2B agency fear of being handed off to junior account managers.",
  },
];

export const CORE_SERVICES: ServiceCardItem[] = [
  {
    id: "brand-positioning",
    title: "Brand Positioning & Category Dominance",
    category: "Strategic Foundation",
    description:
      "Transform commodity features into an urgent strategic narrative that commands premium pricing and separates your brand from legacy incumbents.",
    deliverables: [
      "Category POV & Enemy Framing Narrative",
      "Executive Sales Enablement & Deck Architecture",
      "Competitive Differentiation Matrix",
      "Pricing & Tier Packaging Strategy",
    ],
    kpi: "+45% Win-Rate in Competitive Deals",
    iconName: "Target",
    caseStudyRef: {
      client: "VeloceCloud",
      metric: "+60% Average Enterprise Deal Size",
    },
  },
  {
    id: "growth-marketing",
    title: "Growth Marketing & ABM Pipeline",
    category: "Demand Engine",
    description:
      "Full-funnel Account-Based Marketing (ABM) engines that surround high-value enterprise buying committees with tailored proof points.",
    deliverables: [
      "Target Account ICP Tier 1–3 Profiling",
      "Multi-Touch Revenue Attribution Engine",
      "Executive Direct-Mail & Digital Surround",
      "Buying Committee Persona Mapping",
    ],
    kpi: "3.4x Enterprise Pipeline Velocity",
    iconName: "TrendingUp",
    caseStudyRef: {
      client: "NovaSecure",
      metric: "$14M Attributed Sales Pipeline",
    },
  },
  {
    id: "paid-acquisition",
    title: "Paid Acquisition & Demand Gen",
    category: "Performance Acquisition",
    description:
      "High-intent performance advertising across LinkedIn, Google Search, and industry publications governed by strict CAC-to-LTV ratios.",
    deliverables: [
      "LinkedIn Thought Leader & Document Ads",
      "High-Intent Search Keyword Capture",
      "Continuous Ad Creative & Landing Page A/B Testing",
      "CAC & Payback Period Governance",
    ],
    kpi: "4.2x ROAS on Qualified SQLs",
    iconName: "BarChart3",
    caseStudyRef: {
      client: "Axiom FinTech",
      metric: "-42% Customer Acquisition Cost",
    },
  },
  {
    id: "marketing-automation",
    title: "Marketing Automation & RevOps",
    category: "Operational Velocity",
    description:
      "Seamless CRM architectures, predictive lead scoring models, and AI-enabled nurturing workflows that eliminate pipeline leakage.",
    deliverables: [
      "HubSpot / Salesforce RevOps Architecture",
      "Predictive Lead Scoring & Routing Rules",
      "Automated Executive Case-Study Drips",
      "Pipeline Velocity Attribution Dashboard",
    ],
    kpi: "-38% Sales Cycle Duration",
    iconName: "Cpu",
    caseStudyRef: {
      client: "CloudPulse",
      metric: "98.4% Pipeline Attribution Accuracy",
    },
  },
];

export const METRIC_HIGHLIGHTS: MetricHighlight[] = [
  {
    value: "+314%",
    label: "Enterprise Pipeline Velocity",
    caption: "SaaS Series B Leader",
    trend: "+68% YoY average across portfolio",
  },
  {
    value: "4.2x",
    label: "LinkedIn ROAS on SQLs",
    caption: "FinTech Enterprise Provider",
    trend: "Verified across $3.8M ad spend",
  },
  {
    value: "$48M+",
    label: "Attributed ARR Generated",
    caption: "Across Client Portfolio in 2025",
    trend: "100% CRM multi-touch verification",
  },
  {
    value: "-42%",
    label: "Customer Acquisition Cost",
    caption: "B2B Cloud Infrastructure",
    trend: "Achieved within first 90 days",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "velocecloud",
    client: "VeloceCloud",
    sector: "SaaS",
    title: "How Category Positioning Doubled Enterprise ACV from $65k to $140k",
    metricValue: "+314%",
    metricLabel: "Pipeline Velocity",
    description:
      "VeloceCloud was competing in a crowded DevOps space on feature parity. Kiran Markets architected a new 'Cloud Resilience' category narrative and deployed targeted ABM campaigns to Fortune 1000 CTOs.",
    duration: "6 Months Engagement",
    quote:
      "Kiran Markets didn't just tweak our ads—they redefined our category narrative. Within 90 days, our enterprise deal size grew by 60%.",
  },
  {
    id: "axiom-fintech",
    client: "Axiom FinTech",
    sector: "FinTech",
    title: "Scaling High-Intent Demand Generation for CFO Decision Makers",
    metricValue: "4.2x",
    metricLabel: "ROAS on Qualified SQLs",
    description:
      "Axiom needed to lower CAC while scaling institutional leads. We restructured their LinkedIn Thought Leader campaigns and deployed interactive benchmarking calculators.",
    duration: "4 Months Engagement",
    quote:
      "Nova's AI strategy framework and Kiran's hands-on executive guidance gave our leadership team complete clarity. Best marketing investment in 5 years.",
  },
  {
    id: "novasecure",
    client: "NovaSecure Enterprise",
    sector: "DeepTech",
    title: "Building an Account-Based Pipeline That Generated $14M in Attributed Opportunities",
    metricValue: "$14M",
    metricLabel: "Attributed Sales Pipeline",
    description:
      "Zeroing in on 120 target financial institutions with multi-touch direct mail, executive roundtable invitations, and synchronized digital ads.",
    duration: "9 Months Engagement",
    quote:
      "Their ABM demand engine transformed our LinkedIn presence from vanity impressions to $14M in attributed sales pipeline in two quarters.",
  },
  {
    id: "cloudpulse",
    client: "CloudPulse Infrastructure",
    sector: "Enterprise Services",
    title: "RevOps & HubSpot Automation Engine Reclaiming 28% Dormant Pipeline",
    metricValue: "-38%",
    metricLabel: "Sales Cycle Duration",
    description:
      "Integrated predictive lead scoring and automated case-study drip sequences tailored to ICP pain points, reducing average time-to-close by 34 days.",
    duration: "3 Months Engagement",
    quote:
      "We finally have complete attribution visibility across our sales and marketing teams.",
  },
];

export const PROCESS_TIMELINE: ProcessStep[] = [
  {
    step: "Phase 01",
    title: "Deep Discovery & Audit",
    duration: "Days 1–14",
    description:
      "We audit your existing CRM attribution, historical channel performance, sales call transcripts, and competitive positioning to identify pipeline leakage.",
    milestone: "Comprehensive Revenue & Bottleneck Audit Delivered",
  },
  {
    step: "Phase 02",
    title: "Positioning & Economics Architecture",
    duration: "Days 15–30",
    description:
      "We refine your Category POV, build high-intent target account lists (ICPs), and engineer conversion-ready landing hubs and sales enablement decks.",
    milestone: "Category Narrative & Messaging Playbook Signed Off",
  },
  {
    step: "Phase 03",
    title: "Omnichannel Sprint Execution",
    duration: "Days 31–60",
    description:
      "Launch of Account-Based Marketing campaigns, LinkedIn executive thought leadership, and high-intent search capture with weekly sprint optimization.",
    milestone: "First Wave of Enterprise SQLs & Pipeline Expansion",
  },
  {
    step: "Phase 04",
    title: "Scale & Attribution Optimization",
    duration: "Days 61–90+",
    description:
      "Continuous conversion rate optimization, multi-touch attribution recalibration, and scaling ad budgets into highest-yield enterprise segments.",
    milestone: "Predictable, Scaled B2B Revenue Engine",
  },
];

export const CLIENT_TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Kiran Markets didn't just tweak our ads—they redefined our category narrative. Within 90 days, our enterprise deal size grew by 60% and our pipeline velocity tripled.",
    author: "Marcus Vance",
    title: "Chief Revenue Officer",
    company: "VeloceCloud (Series C SaaS)",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    sector: "SaaS",
  },
  {
    quote:
      "Nova's AI strategy framework and Kiran's hands-on executive guidance gave our leadership team complete clarity. Best marketing agency investment we've made in 5 years.",
    author: "Elena Rostova",
    title: "Co-Founder & CEO",
    company: "Axiom FinTech",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    sector: "FinTech",
  },
  {
    quote:
      "Their ABM demand engine transformed our LinkedIn presence from vanity impressions to $14M in attributed sales pipeline in two quarters.",
    author: "David Sterling",
    title: "VP of Marketing",
    company: "NovaSecure Enterprise",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    sector: "DeepTech",
  },
];

export const CLIENT_LOGOS = [
  { name: "VeloceCloud", label: "Series C SaaS" },
  { name: "Axiom FinTech", label: "FinTech Enterprise" },
  { name: "NovaSecure", label: "Enterprise Security" },
  { name: "CloudPulse", label: "Cloud Infrastructure" },
  { name: "Apex Data Labs", label: "AI & Analytics" },
  { name: "Sovereign Systems", label: "B2B Hardware & IoT" },
];
