import { env } from "@/lib/env";
import type { MailboxProvider } from "@/lib/providers/interfaces";

export class NylasProvider implements MailboxProvider {
  async connectInbox(input: {
    provider?: string;
    loginHint?: string;
    redirectUri: string;
    state: string;
  }) {
    if (!env.hasNylas || !env.NYLAS_CLIENT_ID) {
      return {
        authorizationUrl: `${env.APP_URL}/app/inboxes?demo=1&provider=${input.provider ?? env.NYLAS_PROVIDER}`,
      };
    }

    const authUrl = new URL("/v3/connect/auth", env.NYLAS_API_URI);
    authUrl.searchParams.set("client_id", env.NYLAS_CLIENT_ID);
    authUrl.searchParams.set("redirect_uri", input.redirectUri);
    authUrl.searchParams.set("response_type", "code");
    authUrl.searchParams.set("access_type", "offline");
    authUrl.searchParams.set("provider", input.provider ?? env.NYLAS_PROVIDER);
    authUrl.searchParams.set("state", input.state);

    if (input.loginHint) {
      authUrl.searchParams.set("login_hint", input.loginHint);
    }

    return {
      authorizationUrl: authUrl.toString(),
    };
  }

  async exchangeCodeForToken(input: { code: string; redirectUri: string }) {
    if (!env.hasNylas || !env.NYLAS_CLIENT_ID || !env.NYLAS_API_KEY) {
      return {
        grantId: crypto.randomUUID(),
        email: "demo-inbox@example.com",
      };
    }

    const response = await fetch(new URL("/v3/connect/token", env.NYLAS_API_URI), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: env.NYLAS_CLIENT_ID,
        client_secret: env.NYLAS_API_KEY,
        code: input.code,
        grant_type: "authorization_code",
        redirect_uri: input.redirectUri,
      }),
    });

    if (!response.ok) {
      throw new Error(`Nylas token exchange failed with status ${response.status}`);
    }

    const payload = (await response.json()) as {
      grant_id?: string;
      email?: string;
    };

    return {
      grantId: payload.grant_id ?? crypto.randomUUID(),
      email: payload.email,
    };
  }

  async sendSequenceStep() {
    return {
      providerMessageId: crypto.randomUUID(),
      accepted: true,
    };
  }

  async syncReplies() {
    return {
      syncedMessages: 4,
    };
  }
}
