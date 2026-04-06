import type { FeatureCard, NavItem, PricingTier } from "@/types/app";
import { env } from "@/lib/env";

export const siteConfig = {
  name: env.APP_NAME,
  description:
    "Backlink Generator helps SEO agencies discover qualified backlink opportunities, enrich contacts, and run outreach that turns rankings into revenue.",
  url: env.APP_URL,
};

export const marketingNav: NavItem[] = [
  { title: "Features", href: "/features" },
  { title: "Pricing", href: "/pricing" },
  { title: "Demo", href: "/demo" },
];

export const dashboardNav: NavItem[] = [
  { title: "Overview", href: "/app" },
  { title: "Onboarding", href: "/app/onboarding" },
  { title: "Prospects", href: "/app/prospects" },
  { title: "Contacts", href: "/app/contacts" },
  { title: "Campaigns", href: "/app/campaigns" },
  { title: "Inboxes", href: "/app/inboxes" },
  { title: "Billing", href: "/app/billing" },
  { title: "Settings", href: "/app/settings" },
];

export const featureCards: FeatureCard[] = [
  {
    kicker: "Opportunity engine",
    title: "Backlink gap analysis built for client workspaces",
    description:
      "Compare every client against competitors, cluster the best opportunities, and score them with traffic, authority, fit, and contactability signals.",
  },
  {
    kicker: "Outreach system",
    title: "Connected inbox campaigns with reply-aware guardrails",
    description:
      "Launch sequences from real inboxes, cap volume per sender, stop follow-ups when replies arrive, and keep deliverability protected by default.",
  },
  {
    kicker: "Revenue proof",
    title: "Dashboards that connect links won to commercial outcomes",
    description:
      "Show clients how each campaign impacts rankings, qualified traffic, and high-intent content pages instead of dumping raw SEO data.",
  },
];

export const workflowSteps = [
  "Create a client workspace and define target pages, keywords, and commercial goals.",
  "Ingest competitor link data and surface the best-fit backlink opportunities.",
  "Enrich contacts, build outreach sequences, and send from connected inboxes.",
  "Track replies, wins, and client-facing performance from one operating layer.",
];

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    monthly: 149,
    description: "For boutique agencies validating a repeatable outreach engine.",
    limits: [
      "3 client workspaces",
      "2 connected inboxes",
      "2,500 scored prospects / month",
      "White-label client dashboards",
    ],
  },
  {
    name: "Growth",
    monthly: 349,
    description: "For agencies running multiple outbound link acquisition motions.",
    highlight: true,
    limits: [
      "10 client workspaces",
      "8 connected inboxes",
      "10,000 scored prospects / month",
      "Sequence analytics and billing controls",
    ],
  },
  {
    name: "Scale",
    monthly: 799,
    description: "For teams operating backlink acquisition as a core delivery line.",
    limits: [
      "Unlimited workspaces",
      "20 connected inboxes",
      "40,000 scored prospects / month",
      "Priority onboarding and SLA support",
    ],
  },
];

export const faqItems = [
  {
    question: "Does Backlink Generator auto-submit links everywhere?",
    answer:
      "No. The product is designed for white-hat prospecting and outreach execution. It helps agencies identify qualified link opportunities and manage contact-driven campaigns.",
  },
  {
    question: "Can agencies separate client workspaces?",
    answer:
      "Yes. Workspaces isolate data, permissions, campaigns, and billing usage so agencies can operate multiple accounts cleanly.",
  },
  {
    question: "Will the app still work before every provider is connected?",
    answer:
      "Yes. Demo mode keeps the product explorable while you wire in Supabase, Stripe, DataForSEO, Hunter, and Nylas credentials.",
  },
];
