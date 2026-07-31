export interface ColorToken {
  name: string;
  hex: string;
  usage: string;
  tailwindClass?: string;
}

export interface SectionBlueprint {
  id: string;
  name: string;
  heading: string;
  subheadline: string;
  cta?: {
    primary: string;
    secondary?: string;
  };
  componentSpec: string;
  colorAssignment: string;
  copyRationale?: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  kpi: string;
  iconName: string;
  caseStudyRef?: {
    client: string;
    metric: string;
  };
}

export interface MetricHighlight {
  value: string;
  label: string;
  caption: string;
  trend?: string;
}

export interface CaseStudyItem {
  id: string;
  client: string;
  sector: "SaaS" | "FinTech" | "DeepTech" | "Enterprise Services";
  title: string;
  metricValue: string;
  metricLabel: string;
  description: string;
  duration: string;
  quote?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  milestone: string;
  duration: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  title: string;
  company: string;
  avatar: string;
  sector: string;
}

export interface NovaMessage {
  id: string;
  role: "assistant" | "user";
  content: string;
  timestamp: string;
  stage?: number;
  subStage?: number;
  isStage4?: boolean;
  isStage5?: boolean;
}

export interface StrategyCallFormData {
  fullName: string;
  email: string;
  company: string;
  website: string;
  monthlySpend: string;
  primaryGoal: string;
  preferredDate: string;
  preferredTime: string;
}
