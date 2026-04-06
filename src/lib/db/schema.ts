import {
  boolean,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const workspaceRoleEnum = pgEnum("workspace_role", ["owner", "admin", "member"]);
export const prospectStatusEnum = pgEnum("prospect_status", [
  "new",
  "qualified",
  "in_review",
  "queued",
  "in_progress",
  "won",
  "paused",
]);
export const campaignStatusEnum = pgEnum("campaign_status", ["draft", "active", "paused"]);
export const subscriptionStatusEnum = pgEnum("subscription_status", [
  "trialing",
  "active",
  "past_due",
  "canceled",
]);
export const syncJobStatusEnum = pgEnum("sync_job_status", ["pending", "running", "failed", "completed"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
};

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  authUserId: uuid("auth_user_id").notNull().unique(),
  email: varchar("email", { length: 255 }).notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  ...timestamps,
});

export const workspaces = pgTable("workspaces", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  primaryDomain: varchar("primary_domain", { length: 255 }).notNull(),
  industry: varchar("industry", { length: 120 }),
  outreachGoals: text("outreach_goals"),
  settings: jsonb("settings").$type<Record<string, string | number | boolean>>().default({}),
  ...timestamps,
});

export const workspaceMembers = pgTable("workspace_members", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  role: workspaceRoleEnum("role").default("member").notNull(),
  ...timestamps,
});

export const clientSites = pgTable("client_sites", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  domain: varchar("domain", { length: 255 }).notNull(),
  homePageUrl: varchar("home_page_url", { length: 255 }).notNull(),
  targetPages: jsonb("target_pages").$type<string[]>().default([]).notNull(),
  targetKeywords: jsonb("target_keywords").$type<string[]>().default([]).notNull(),
  ...timestamps,
});

export const competitors = pgTable("competitors", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  domain: varchar("domain", { length: 255 }).notNull(),
  ...timestamps,
});

export const prospects = pgTable("prospects", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  domain: varchar("domain", { length: 255 }).notNull(),
  sourceUrl: varchar("source_url", { length: 512 }).notNull(),
  linkType: varchar("link_type", { length: 40 }).notNull(),
  authorityScore: integer("authority_score").notNull(),
  trafficScore: integer("traffic_score").notNull(),
  topicalFitScore: integer("topical_fit_score").notNull(),
  contactabilityScore: integer("contactability_score").notNull(),
  difficultyScore: integer("difficulty_score").notNull(),
  overallScore: integer("overall_score").notNull(),
  status: prospectStatusEnum("status").default("new").notNull(),
  assignedCampaignId: uuid("assigned_campaign_id"),
  notes: text("notes"),
  ...timestamps,
});

export const prospectContacts = pgTable("prospect_contacts", {
  id: uuid("id").defaultRandom().primaryKey(),
  prospectId: uuid("prospect_id")
    .references(() => prospects.id, { onDelete: "cascade" })
    .notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 120 }),
  email: varchar("email", { length: 255 }),
  confidence: integer("confidence").default(0).notNull(),
  ...timestamps,
});

export const campaigns = pgTable("campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  status: campaignStatusEnum("status").default("draft").notNull(),
  targetCount: integer("target_count").default(0).notNull(),
  replyRate: integer("reply_rate").default(0).notNull(),
  positiveRate: integer("positive_rate").default(0).notNull(),
  ...timestamps,
});

export const campaignSteps = pgTable("campaign_steps", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id")
    .references(() => campaigns.id, { onDelete: "cascade" })
    .notNull(),
  stepOrder: integer("step_order").notNull(),
  dayOffset: integer("day_offset").notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  bodyMarkdown: text("body_markdown").notNull(),
  ...timestamps,
});

export const campaignMessages = pgTable("campaign_messages", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id")
    .references(() => campaigns.id, { onDelete: "cascade" })
    .notNull(),
  prospectId: uuid("prospect_id")
    .references(() => prospects.id, { onDelete: "cascade" })
    .notNull(),
  inboxConnectionId: uuid("inbox_connection_id"),
  providerMessageId: varchar("provider_message_id", { length: 255 }),
  subject: varchar("subject", { length: 255 }).notNull(),
  bodyHtml: text("body_html").notNull(),
  sentAt: timestamp("sent_at", { withTimezone: true }),
  repliedAt: timestamp("replied_at", { withTimezone: true }),
  bounceDetected: boolean("bounce_detected").default(false).notNull(),
  optedOut: boolean("opted_out").default(false).notNull(),
  ...timestamps,
});

export const inboxConnections = pgTable("inbox_connections", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  provider: varchar("provider", { length: 40 }).notNull(),
  label: varchar("label", { length: 255 }).notNull(),
  providerGrantId: varchar("provider_grant_id", { length: 255 }),
  warmupState: varchar("warmup_state", { length: 40 }).default("warming").notNull(),
  dailyCap: integer("daily_cap").default(25).notNull(),
  sentToday: integer("sent_today").default(0).notNull(),
  ...timestamps,
});

export const providerSyncJobs = pgTable("provider_sync_jobs", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  provider: varchar("provider", { length: 80 }).notNull(),
  jobType: varchar("job_type", { length: 80 }).notNull(),
  status: syncJobStatusEnum("status").default("pending").notNull(),
  payload: jsonb("payload").$type<Record<string, string | number | boolean | string[]>>(),
  lastError: text("last_error"),
  ...timestamps,
});

export const subscriptions = pgTable("subscriptions", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  stripeCustomerId: varchar("stripe_customer_id", { length: 255 }).notNull(),
  stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }).notNull().unique(),
  planKey: varchar("plan_key", { length: 80 }).notNull(),
  status: subscriptionStatusEnum("status").default("trialing").notNull(),
  trialEndsAt: timestamp("trial_ends_at", { withTimezone: true }),
  currentPeriodEndsAt: timestamp("current_period_ends_at", { withTimezone: true }),
  ...timestamps,
});

export const activityEvents = pgTable("activity_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  workspaceId: uuid("workspace_id")
    .references(() => workspaces.id, { onDelete: "cascade" })
    .notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  detail: text("detail"),
  eventType: varchar("event_type", { length: 80 }).notNull(),
  ...timestamps,
});
