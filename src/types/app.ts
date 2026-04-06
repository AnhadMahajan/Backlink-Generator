export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export type Metric = {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "steady";
  hint: string;
};

export type ProspectStatus =
  | "new"
  | "qualified"
  | "in_review"
  | "queued"
  | "in_progress"
  | "won"
  | "paused";

export type Prospect = {
  id: string;
  domain: string;
  sourceUrl: string;
  linkType: "guest_post" | "resource_page" | "digital_pr" | "broken_link";
  authorityScore: number;
  trafficScore: number;
  topicalFitScore: number;
  contactabilityScore: number;
  difficultyScore: number;
  overallScore: number;
  status: ProspectStatus;
  assignedCampaignId?: string | null;
  decisionMaker: string;
  role: string;
  lastTouch: string;
  notes: string;
};

export type Contact = {
  id: string;
  name: string;
  role: string;
  email: string;
  confidence: number;
  sourceDomain: string;
};

export type CampaignStep = {
  id: string;
  dayOffset: number;
  subject: string;
  preview: string;
};

export type Campaign = {
  id: string;
  name: string;
  status: "draft" | "active" | "paused";
  targetCount: number;
  sentCount: number;
  replyRate: number;
  positiveRate: number;
  steps: CampaignStep[];
};

export type InboxConnection = {
  id: string;
  label: string;
  provider: "google" | "microsoft";
  warmupState: "healthy" | "warming";
  dailyCap: number;
  sentToday: number;
};

export type PricingTier = {
  name: string;
  monthly: number;
  description: string;
  highlight?: boolean;
  limits: string[];
};

export type WorkspaceSummary = {
  agency: string;
  workspace: string;
  domain: string;
  competitors: string[];
  targetPages: string[];
  goals: string[];
};

export type ActivityEvent = {
  id: string;
  title: string;
  timestamp: string;
  detail: string;
};

export type FeatureCard = {
  title: string;
  kicker: string;
  description: string;
};

export type SubscriptionSummary = {
  planKey: string;
  status: string;
  trialEndsAt?: string | null;
  currentPeriodEndsAt?: string | null;
};
