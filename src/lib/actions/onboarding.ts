"use server";

import { seoDataProvider, contactProvider } from "@/lib/providers";
import { env } from "@/lib/env";
import { scoreProspect } from "@/lib/data/scoring";
import { getActionContext } from "@/lib/workspace-data";
import { slugify } from "@/lib/utils";
import { onboardingSchema, type OnboardingInput } from "@/lib/validators";

export type OnboardingActionState = {
  success: boolean;
  message: string;
  workspaceSlug?: string;
};

function splitList(value: string) {
  return value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export async function submitOnboardingAction(
  input: OnboardingInput,
): Promise<OnboardingActionState> {
  const parsed = onboardingSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: "Complete every onboarding field before creating the workspace.",
    };
  }

  if (env.isDemoMode) {
    return {
      success: true,
      message: "Demo mode keeps the seeded workspace static. Disable demo mode to persist new workspaces.",
      workspaceSlug: slugify(parsed.data.workspaceName),
    };
  }

  const context = await getActionContext();

  if (!context) {
    return {
      success: false,
      message: "Sign in with Supabase before creating a live workspace, or re-enable demo mode.",
    };
  }

  const competitors = splitList(parsed.data.competitorDomains);
  const targetPages = splitList(parsed.data.targetPages);
  const goals = splitList(parsed.data.goals);
  const baseSlug = slugify(parsed.data.workspaceName);
  let workspaceSlug = baseSlug;
  let suffix = 2;

  while (true) {
    const { data: existing } = await context.admin
      .from("workspaces")
      .select("id")
      .eq("slug", workspaceSlug)
      .maybeSingle<{ id: string }>();

    if (!existing) {
      break;
    }

    workspaceSlug = `${baseSlug}-${suffix}`;
    suffix += 1;
  }

  const { data: workspace, error: workspaceError } = await context.admin
    .from("workspaces")
    .insert({
      name: parsed.data.workspaceName,
      slug: workspaceSlug,
      primary_domain: parsed.data.primaryDomain,
      outreach_goals: goals.join(", "),
      settings: {
        agencyName: parsed.data.agencyName,
        targetPages,
        pipelineInfluence: 0,
      },
    })
    .select("id, slug")
    .single<{ id: string; slug: string }>();

  if (workspaceError || !workspace) {
    return {
      success: false,
      message: workspaceError?.message ?? "The workspace could not be created.",
    };
  }

  await context.admin.from("workspace_members").insert({
    workspace_id: workspace.id,
    user_id: context.appUser.id,
    role: "owner",
  });

  await context.admin.from("client_sites").insert({
    workspace_id: workspace.id,
    domain: parsed.data.primaryDomain,
    home_page_url: `https://${parsed.data.primaryDomain.replace(/^https?:\/\//, "")}`,
    target_pages: targetPages,
    target_keywords: [],
  });

  if (competitors.length > 0) {
    await context.admin.from("competitors").insert(
      competitors.map((domain) => ({
        workspace_id: workspace.id,
        domain,
      })),
    );
  }

  await context.admin.from("activity_events").insert({
    workspace_id: workspace.id,
    title: "Workspace created",
    detail: "Initial agency brief captured and client workspace provisioned.",
    event_type: "workspace_created",
  });

  const backlinkProspects = await seoDataProvider
    .getBacklinkGap({
      domain: parsed.data.primaryDomain,
      competitors,
    })
    .catch(() => []);

  let insertedProspects:
    | Array<{
        id: string;
        domain: string;
      }>
    | null = null;

  if (backlinkProspects.length > 0) {
    const { data } = await context.admin
      .from("prospects")
      .insert(
        backlinkProspects.slice(0, 24).map((prospect) => ({
          workspace_id: workspace.id,
          domain: prospect.domain,
          source_url: prospect.sourceUrl,
          link_type: prospect.linkType,
          authority_score: prospect.authorityScore,
          traffic_score: prospect.trafficScore,
          topical_fit_score: prospect.topicalFitScore,
          contactability_score: prospect.contactabilityScore,
          difficulty_score: prospect.difficultyScore,
          overall_score: scoreProspect({
            authorityScore: prospect.authorityScore,
            trafficScore: prospect.trafficScore,
            topicalFitScore: prospect.topicalFitScore,
            contactabilityScore: prospect.contactabilityScore,
            difficultyScore: prospect.difficultyScore,
          }),
          status: "qualified",
          notes: "Generated during onboarding from competitor backlink gap analysis.",
        })),
      )
      .select("id, domain");

    insertedProspects = data as Array<{ id: string; domain: string }> | null;
  }

  if (insertedProspects && insertedProspects.length > 0) {
    const { data: campaign } = await context.admin
      .from("campaigns")
      .insert({
        workspace_id: workspace.id,
        name: "First Backlink Sprint",
        status: "draft",
        target_count: insertedProspects.length,
        reply_rate: 0,
        positive_rate: 0,
      })
      .select("id")
      .single<{ id: string }>();

    if (campaign) {
      await context.admin.from("campaign_steps").insert([
        {
          campaign_id: campaign.id,
          step_order: 1,
          day_offset: 0,
          subject: "Data-backed backlink angle for your editorial calendar",
          body_markdown:
            "Lead with the strongest benchmark or broken-link replacement angle tied to the target page.",
        },
        {
          campaign_id: campaign.id,
          step_order: 2,
          day_offset: 4,
          subject: "Quick follow-up if this resource list is still active",
          body_markdown:
            "Short follow-up that points to the exact URL and the specific section where the placement fits.",
        },
      ]);
    }

    const contactPayload = [];

    for (const prospect of insertedProspects.slice(0, 8)) {
      const matches = await contactProvider.findContacts(prospect.domain).catch(() => []);

      for (const match of matches.slice(0, 2)) {
        contactPayload.push({
          prospect_id: prospect.id,
          name: match.name,
          role: match.role,
          email: match.email,
          confidence: match.confidence,
        });
      }
    }

    if (contactPayload.length > 0) {
      await context.admin.from("prospect_contacts").insert(contactPayload);
    }

    await context.admin.from("provider_sync_jobs").insert([
      {
        workspace_id: workspace.id,
        provider: "dataforseo",
        job_type: "backlink_gap_seed",
        status: "completed",
        payload: {
          primaryDomain: parsed.data.primaryDomain,
          competitorCount: competitors.length,
        },
      },
      {
        workspace_id: workspace.id,
        provider: "hunter",
        job_type: "contact_enrichment_seed",
        status: "completed",
        payload: {
          prospectCount: insertedProspects.length,
        },
      },
    ]);
  }

  return {
    success: true,
    message: "Workspace created and seeded with an initial prospect set. Billing and inboxes can be connected next.",
    workspaceSlug: workspace.slug,
  };
}
