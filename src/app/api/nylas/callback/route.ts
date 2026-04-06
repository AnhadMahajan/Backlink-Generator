import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { decodeNylasState } from "@/lib/nylas-state";
import { mailboxProvider } from "@/lib/providers";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { getSupabaseServerClient } from "@/lib/supabase/server";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const rawState = url.searchParams.get("state");

  if (!code || !rawState) {
    return NextResponse.redirect(`${env.APP_URL}/app/inboxes?status=missing-code`);
  }

  const supabase = await getSupabaseServerClient();
  const admin = getSupabaseAdminClient();

  if (!supabase || !admin) {
    return NextResponse.redirect(`${env.APP_URL}/app/inboxes?status=missing-config`);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(`${env.APP_URL}/login`);
  }

  const state = decodeNylasState(rawState);

  if (!state) {
    return NextResponse.redirect(`${env.APP_URL}/app/inboxes?status=invalid-state`);
  }

  const redirectUri = new URL("/api/nylas/callback", env.APP_URL).toString();

  try {
    const token = await mailboxProvider.exchangeCodeForToken({
      code,
      redirectUri,
    });

    const { data: existing } = await admin
      .from("inbox_connections")
      .select("id")
      .eq("provider_grant_id", token.grantId)
      .maybeSingle<{ id: string }>();

    if (!existing) {
      await admin.from("inbox_connections").insert({
        workspace_id: state.workspaceId,
        provider: state.provider,
        label: token.email ?? `${state.provider} inbox`,
        provider_grant_id: token.grantId,
        warmup_state: "warming",
        daily_cap: 25,
        sent_today: 0,
      });
    }

    await admin.from("activity_events").insert({
      workspace_id: state.workspaceId,
      title: "Inbox connected",
      detail: `${state.provider} inbox authorization completed successfully.`,
      event_type: "inbox_connected",
    });

    return NextResponse.redirect(`${env.APP_URL}/app/inboxes?status=connected`);
  } catch {
    return NextResponse.redirect(`${env.APP_URL}/app/inboxes?status=connection-error`);
  }
}
