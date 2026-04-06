import { cache } from "react";
import { formatDistanceToNow } from "date-fns";
import type { User } from "@supabase/supabase-js";
import type {
  ActivityEvent,
  Campaign,
  Contact,
  InboxConnection,
  Metric,
  Prospect,
  SubscriptionSummary,
  WorkspaceSummary,
} from "@/types/app";
import { demoData } from "@/lib/data/demo";
import { env } from "@/lib/env";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { scoreProspect } from "@/lib/data/scoring";

type AppUserRecord = {
  id: string;
  email: string;
  full_name: string;
};

type WorkspaceRecord = {
  id: string;
  name: string;
  slug: string;
  primary_domain: string;
  outreach_goals: string | null;
  settings: Record<string, unknown> | null;
};

type ClientSiteRecord = {
  target_pages: string[] | null;
};

type WorkspaceMembership = {
  workspace_id: string;
  role: string;
};

type ProspectRecord = {
  id: string;
  domain: string;
  source_url: string;
  link_type: string;
  authority_score: number;
  traffic_score: number;
  topical_fit_score: number;
  contactability_score: number;
  difficulty_score: number;
  overall_score: number;
  status: Prospect["status"];
  assigned_campaign_id: string | null;
  notes: string | null;
  created_at: string;
};

type ContactRecord = {
  id: string;
  prospect_id: string;
  name: string;
  role: string | null;
  email: string | null;
  confidence: number;
};

type CampaignRecord = {
  id: string;
  name: string;
  status: Campaign["status"];
  target_count: number;
  reply_rate: number;
  positive_rate: number;
};

type CampaignStepRecord = {
  id: string;
  campaign_id: string;
  day_offset: number;
  subject: string;
  body_markdown: string;
};

type CampaignMessageRecord = {
  campaign_id: string;
  sent_at: string | null;
  replied_at: string | null;
};

type InboxRecord = {
  id: string;
  label: string;
  provider: string;
  warmup_state: string;
  daily_cap: number;
  sent_today: number;
};

type ActivityRecord = {
  id: string;
  title: string;
  detail: string | null;
  created_at: string;
};

type SubscriptionRecord = {
  plan_key: string;
  status: string;
  trial_ends_at: string | null;
  current_period_ends_at: string | null;
};

export type WorkspaceRuntime = {
  status: "ready" | "needs_auth" | "needs_setup" | "misconfigured";
  reason?: string;
  session: {
    user: {
      name: string;
      email: string;
    };
    isDemo: boolean;
  } | null;
  canPersist: boolean;
  workspace: (WorkspaceSummary & { id: string; role: string }) | null;
  prospects: Prospect[];
  contacts: Contact[];
  campaigns: Campaign[];
  inboxConnections: InboxConnection[];
  workspaceMetrics: Metric[];
  activityFeed: ActivityEvent[];
  subscription: SubscriptionSummary | null;
};

function createEmptyMetrics(): Metric[] {
  return [
    {
      label: "Qualified Prospects",
      value: "0",
      delta: "0%",
      trend: "steady",
      hint: "Run onboarding and competitor discovery to generate the first prospect set.",
    },
    {
      label: "Reply Rate",
      value: "0%",
      delta: "0%",
      trend: "steady",
      hint: "Reply rate appears after connected inboxes start sending tracked sequences.",
    },
    {
      label: "Links Won",
      value: "0",
      delta: "0 this month",
      trend: "steady",
      hint: "Won links accumulate once prospects move through outreach and confirmation.",
    },
    {
      label: "Pipeline Influence",
      value: "$0",
      delta: "Waiting on attribution",
      trend: "steady",
      hint: "Set pipeline influence in workspace settings or sync attribution later.",
    },
  ];
}

function createEmptyRuntime(
  status: WorkspaceRuntime["status"],
  overrides?: Partial<WorkspaceRuntime>,
): WorkspaceRuntime {
  return {
    status,
    reason: overrides?.reason,
    session: overrides?.session ?? null,
    canPersist: overrides?.canPersist ?? false,
    workspace: overrides?.workspace ?? null,
    prospects: overrides?.prospects ?? [],
    contacts: overrides?.contacts ?? [],
    campaigns: overrides?.campaigns ?? [],
    inboxConnections: overrides?.inboxConnections ?? [],
    workspaceMetrics: overrides?.workspaceMetrics ?? createEmptyMetrics(),
    activityFeed: overrides?.activityFeed ?? [],
    subscription: overrides?.subscription ?? null,
  };
}

function splitList(value: string | null | undefined) {
  if (!value) {
    return [];
  }

  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function formatMetricCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

async function ensureAppUserFromAuth(user: User) {
  const admin = getSupabaseAdminClient();

  if (!admin || !user.email) {
    return null;
  }

  const { data, error } = await admin
    .from("users")
    .upsert(
      {
        auth_user_id: user.id,
        email: user.email,
        full_name: user.user_metadata.full_name ?? user.email,
      },
      {
        onConflict: "auth_user_id",
      },
    )
    .select("id, email, full_name")
    .single<AppUserRecord>();

  if (error) {
    return null;
  }

  return data;
}

async function getWorkspaceMembership(userId: string) {
  const admin = getSupabaseAdminClient();

  if (!admin) {
    return null;
  }

  const { data } = await admin
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle<WorkspaceMembership>();

  return data ?? null;
}

async function getWorkspaceRecord(workspaceId: string) {
  const admin = getSupabaseAdminClient();

  if (!admin) {
    return null;
  }

  const { data } = await admin
    .from("workspaces")
    .select("id, name, slug, primary_domain, outreach_goals, settings")
    .eq("id", workspaceId)
    .maybeSingle<WorkspaceRecord>();

  return data ?? null;
}

export const getWorkspaceRuntime = cache(async (): Promise<WorkspaceRuntime> => {
  if (env.isDemoMode || !env.hasSupabase) {
    return {
      status: "ready",
      session: {
        user: {
          name: "Avery Sloan",
          email: "avery@northstargrowth.com",
        },
        isDemo: true,
      },
      canPersist: false,
      workspace: {
        ...demoData.workspaceSummary,
        id: "demo-workspace",
        role: "owner",
      },
      prospects: demoData.prospects,
      contacts: demoData.contacts,
      campaigns: demoData.campaigns,
      inboxConnections: demoData.inboxConnections,
      workspaceMetrics: demoData.workspaceMetrics,
      activityFeed: demoData.activityFeed,
      subscription: {
        planKey: "growth",
        status: "trialing",
        trialEndsAt: null,
        currentPeriodEndsAt: null,
      },
    };
  }

  const supabase = await getSupabaseServerClient();

  if (!supabase) {
    return createEmptyRuntime("misconfigured", {
      reason: "Supabase server client could not be created.",
    });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return createEmptyRuntime("needs_auth");
  }

  const session = {
    user: {
      name: user.user_metadata.full_name ?? user.email ?? "Workspace User",
      email: user.email ?? "",
    },
    isDemo: false,
  };

  if (!env.hasSupabaseAdmin) {
    return createEmptyRuntime("misconfigured", {
      session,
      reason: "SUPABASE_SERVICE_ROLE_KEY is required for onboarding and workspace persistence.",
    });
  }

  const appUser = await ensureAppUserFromAuth(user);

  if (!appUser) {
    return createEmptyRuntime("misconfigured", {
      session,
      reason: "The authenticated user could not be synchronized into the application database.",
    });
  }

  const membership = await getWorkspaceMembership(appUser.id);

  if (!membership) {
    return createEmptyRuntime("needs_setup", {
      session,
      canPersist: true,
    });
  }

  const workspaceRecord = await getWorkspaceRecord(membership.workspace_id);

  if (!workspaceRecord) {
    return createEmptyRuntime("needs_setup", {
      session,
      canPersist: true,
      reason: "No workspace was found for the current account.",
    });
  }

  const admin = getSupabaseAdminClient();

  if (!admin) {
    return createEmptyRuntime("misconfigured", {
      session,
      reason: "Supabase admin client is unavailable.",
    });
  }

  const [
    clientSitesResult,
    competitorsResult,
    prospectsResult,
    contactsResult,
    campaignsResult,
    campaignStepsResult,
    campaignMessagesResult,
    inboxesResult,
    activityResult,
    subscriptionResult,
  ] = await Promise.all([
    admin
      .from("client_sites")
      .select("target_pages")
      .eq("workspace_id", workspaceRecord.id)
      .limit(1),
    admin
      .from("competitors")
      .select("domain")
      .eq("workspace_id", workspaceRecord.id),
    admin
      .from("prospects")
      .select(
        "id, domain, source_url, link_type, authority_score, traffic_score, topical_fit_score, contactability_score, difficulty_score, overall_score, status, assigned_campaign_id, notes, created_at",
      )
      .eq("workspace_id", workspaceRecord.id)
      .order("overall_score", { ascending: false }),
    admin
      .from("prospect_contacts")
      .select("id, prospect_id, name, role, email, confidence"),
    admin
      .from("campaigns")
      .select("id, name, status, target_count, reply_rate, positive_rate")
      .eq("workspace_id", workspaceRecord.id)
      .order("created_at", { ascending: false }),
    admin
      .from("campaign_steps")
      .select("id, campaign_id, day_offset, subject, body_markdown")
      .order("step_order", { ascending: true }),
    admin
      .from("campaign_messages")
      .select("campaign_id, sent_at, replied_at"),
    admin
      .from("inbox_connections")
      .select("id, label, provider, warmup_state, daily_cap, sent_today")
      .eq("workspace_id", workspaceRecord.id),
    admin
      .from("activity_events")
      .select("id, title, detail, created_at")
      .eq("workspace_id", workspaceRecord.id)
      .order("created_at", { ascending: false })
      .limit(6),
    admin
      .from("subscriptions")
      .select("plan_key, status, trial_ends_at, current_period_ends_at")
      .eq("workspace_id", workspaceRecord.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle<SubscriptionRecord>(),
  ]);

  const clientSite = (clientSitesResult.data?.[0] as ClientSiteRecord | undefined) ?? null;
  const competitorDomains =
    competitorsResult.data?.map((item) => item.domain as string).filter(Boolean) ?? [];

  const liveProspects = (prospectsResult.data ?? []) as ProspectRecord[];
  const prospectMap = new Map(
    liveProspects.map((prospect) => [
      prospect.id,
      {
        id: prospect.id,
        domain: prospect.domain,
        sourceUrl: prospect.source_url,
        linkType: prospect.link_type as Prospect["linkType"],
        authorityScore: prospect.authority_score,
        trafficScore: prospect.traffic_score,
        topicalFitScore: prospect.topical_fit_score,
        contactabilityScore: prospect.contactability_score,
        difficultyScore: prospect.difficulty_score,
        overallScore:
          prospect.overall_score ||
          scoreProspect({
            authorityScore: prospect.authority_score,
            trafficScore: prospect.traffic_score,
            topicalFitScore: prospect.topical_fit_score,
            contactabilityScore: prospect.contactability_score,
            difficultyScore: prospect.difficulty_score,
          }),
        status: prospect.status,
        assignedCampaignId: prospect.assigned_campaign_id,
        decisionMaker: "Unassigned",
        role: "Contact pending",
        lastTouch: formatDistanceToNow(new Date(prospect.created_at), {
          addSuffix: true,
        }),
        notes: prospect.notes ?? "Awaiting outreach owner and enriched contact details.",
      } satisfies Prospect,
    ]),
  );

  const liveContacts = ((contactsResult.data ?? []) as ContactRecord[])
    .filter((contact) => prospectMap.has(contact.prospect_id))
    .map((contact) => ({
      id: contact.id,
      name: contact.name,
      role: contact.role ?? "Unknown role",
      email: contact.email ?? "Email unavailable",
      confidence: contact.confidence,
      sourceDomain: prospectMap.get(contact.prospect_id)?.domain ?? "unknown-domain",
    }));

  const contactByProspectId = new Map<string, ContactRecord>();
  ((contactsResult.data ?? []) as ContactRecord[]).forEach((contact) => {
    if (!contactByProspectId.has(contact.prospect_id)) {
      contactByProspectId.set(contact.prospect_id, contact);
    }
  });

  const prospects = Array.from(prospectMap.values()).map((prospect) => {
    const contact = contactByProspectId.get(prospect.id);

    return {
      ...prospect,
      decisionMaker: contact?.name ?? prospect.decisionMaker,
      role: contact?.role ?? prospect.role,
    };
  });

  const campaignRecords = (campaignsResult.data ?? []) as CampaignRecord[];
  const campaignIds = new Set(campaignRecords.map((campaign) => campaign.id));
  const stepRecords = ((campaignStepsResult.data ?? []) as CampaignStepRecord[]).filter((step) =>
    campaignIds.has(step.campaign_id),
  );
  const messageRecords = ((campaignMessagesResult.data ?? []) as CampaignMessageRecord[]).filter(
    (message) => campaignIds.has(message.campaign_id),
  );

  const campaigns = campaignRecords.map((campaign) => {
    const sentCount = messageRecords.filter(
      (message) => message.campaign_id === campaign.id && message.sent_at,
    ).length;

    return {
      id: campaign.id,
      name: campaign.name,
      status: campaign.status,
      targetCount: campaign.target_count,
      sentCount,
      replyRate: campaign.reply_rate,
      positiveRate: campaign.positive_rate,
      steps: stepRecords
        .filter((step) => step.campaign_id === campaign.id)
        .map((step) => ({
          id: step.id,
          dayOffset: step.day_offset,
          subject: step.subject,
          preview: step.body_markdown.slice(0, 140),
        })),
    } satisfies Campaign;
  });

  const inboxConnections = ((inboxesResult.data ?? []) as InboxRecord[]).map((inbox) => ({
    id: inbox.id,
    label: inbox.label,
    provider: inbox.provider === "microsoft" ? "microsoft" : "google",
    warmupState: inbox.warmup_state === "healthy" ? "healthy" : "warming",
    dailyCap: inbox.daily_cap,
    sentToday: inbox.sent_today,
  })) satisfies InboxConnection[];

  const activityFeed = ((activityResult.data ?? []) as ActivityRecord[]).map((event) => ({
    id: event.id,
    title: event.title,
    timestamp: formatDistanceToNow(new Date(event.created_at), {
      addSuffix: true,
    }),
    detail: event.detail ?? "Operational event recorded in workspace activity.",
  })) satisfies ActivityEvent[];

  const replyMessages = messageRecords.filter((message) => message.replied_at).length;
  const sentMessages = messageRecords.filter((message) => message.sent_at).length;
  const wonLinks = prospects.filter((prospect) => prospect.status === "won").length;
  const qualifiedProspects = prospects.filter((prospect) =>
    ["qualified", "queued", "in_progress", "won"].includes(prospect.status),
  ).length;
  const workspaceSettings = workspaceRecord.settings ?? {};
  const pipelineInfluence =
    Number(workspaceSettings.pipelineInfluence ?? workspaceSettings.pipeline_influence ?? 0) || 0;

  const workspaceMetrics: Metric[] = [
    {
      label: "Qualified Prospects",
      value: qualifiedProspects.toLocaleString("en-US"),
      delta: `${prospects.length} total`,
      trend: qualifiedProspects > 0 ? "up" : "steady",
      hint: "Derived from prospects that already passed fit screening or entered execution.",
    },
    {
      label: "Reply Rate",
      value: sentMessages ? `${((replyMessages / sentMessages) * 100).toFixed(1)}%` : "0%",
      delta: `${replyMessages} replies`,
      trend: replyMessages > 0 ? "up" : "steady",
      hint: "Calculated from tracked campaign messages with reply timestamps.",
    },
    {
      label: "Links Won",
      value: wonLinks.toLocaleString("en-US"),
      delta: `${campaigns.length} campaigns`,
      trend: wonLinks > 0 ? "up" : "steady",
      hint: "Prospects marked as won across active or paused campaigns.",
    },
    {
      label: "Pipeline Influence",
      value: formatMetricCurrency(pipelineInfluence),
      delta: pipelineInfluence > 0 ? "Workspace-set value" : "Set in workspace settings",
      trend: pipelineInfluence > 0 ? "up" : "steady",
      hint: "Use workspace settings to persist attributed pipeline if you are tracking client revenue impact.",
    },
  ];

  const workspace: WorkspaceRuntime["workspace"] = {
    id: workspaceRecord.id,
    role: membership.role,
    agency:
      typeof workspaceSettings.agencyName === "string"
        ? workspaceSettings.agencyName
        : workspaceRecord.name,
    workspace: workspaceRecord.name,
    domain: workspaceRecord.primary_domain,
    competitors: competitorDomains,
    targetPages: clientSite?.target_pages ?? [],
    goals: splitList(workspaceRecord.outreach_goals),
  };

  return {
    status: "ready",
    session,
    canPersist: true,
    workspace,
    prospects,
    contacts: liveContacts,
    campaigns,
    inboxConnections,
    workspaceMetrics,
    activityFeed,
    subscription: subscriptionResult.data
      ? {
          planKey: subscriptionResult.data.plan_key,
          status: subscriptionResult.data.status,
          trialEndsAt: subscriptionResult.data.trial_ends_at,
          currentPeriodEndsAt: subscriptionResult.data.current_period_ends_at,
        }
      : null,
  };
});

export async function getActionContext() {
  if (env.isDemoMode) {
    return null;
  }

  const supabase = await getSupabaseServerClient();
  const admin = getSupabaseAdminClient();

  if (!supabase || !admin) {
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const appUser = await ensureAppUserFromAuth(user);

  if (!appUser) {
    return null;
  }

  const membership = await getWorkspaceMembership(appUser.id);
  const workspace = membership ? await getWorkspaceRecord(membership.workspace_id) : null;

  return {
    supabase,
    admin,
    user,
    appUser,
    membership,
    workspace,
  };
}
