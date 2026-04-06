import { demoData } from "@/lib/data/demo";
import { env } from "@/lib/env";
import type { ContactProvider } from "@/lib/providers/interfaces";

export class HunterProvider implements ContactProvider {
  async findContacts(domainOrUrl: string) {
    if (!env.hasHunter) {
      return demoData.contacts.filter((contact) =>
        domainOrUrl.includes(contact.sourceDomain),
      );
    }

    const normalizedDomain = domainOrUrl
      .replace(/^https?:\/\//, "")
      .split("/")[0]
      .replace(/^www\./, "");
    const endpoint = new URL("https://api.hunter.io/v2/domain-search");
    endpoint.searchParams.set("domain", normalizedDomain);
    endpoint.searchParams.set("limit", "5");

    const response = await fetch(endpoint, {
      headers: {
        Authorization: `Bearer ${env.HUNTER_API_KEY}`,
      },
    });

    if (!response.ok) {
      throw new Error(`Hunter request failed with status ${response.status}`);
    }

    const payload = (await response.json()) as {
      data?: {
        emails?: Array<{
          first_name?: string;
          last_name?: string;
          position?: string;
          value?: string;
          confidence?: number;
        }>;
      };
    };

    return (
      payload.data?.emails?.map((email) => ({
        name:
          `${email.first_name ?? ""} ${email.last_name ?? ""}`.trim() || "Unknown contact",
        role: email.position ?? "Unknown role",
        email: email.value ?? `hello@${normalizedDomain}`,
        confidence: email.confidence ?? 0,
      })) ?? []
    );
  }
}
