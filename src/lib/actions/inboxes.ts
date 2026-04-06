"use server";

import { redirect } from "next/navigation";
import { env } from "@/lib/env";
import { encodeNylasState } from "@/lib/nylas-state";
import { mailboxProvider } from "@/lib/providers";
import { getActionContext } from "@/lib/workspace-data";

export async function connectInboxAction(formData: FormData) {
  const provider = String(formData.get("provider") ?? env.NYLAS_PROVIDER);

  if (env.isDemoMode) {
    redirect(`/app/inboxes?status=connected&provider=${provider}`);
  }

  const context = await getActionContext();

  if (!context) {
    redirect("/login");
  }

  if (!context.workspace) {
    redirect("/app/onboarding");
  }

  const redirectUri = new URL("/api/nylas/callback", env.APP_URL).toString();
  const state = encodeNylasState({
    workspaceId: context.workspace.id,
    provider,
  });

  const { authorizationUrl } = await mailboxProvider.connectInbox({
    provider,
    loginHint: context.user.email ?? undefined,
    redirectUri,
    state,
  });

  redirect(authorizationUrl);
}
