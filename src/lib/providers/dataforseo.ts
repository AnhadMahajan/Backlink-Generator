import { demoData } from "@/lib/data/demo";
import { env } from "@/lib/env";
import { clampScore } from "@/lib/data/scoring";
import type { BacklinkGapRequest, SeoDataProvider } from "@/lib/providers/interfaces";

type DataForSeoReferringDomain = {
  domain: string;
  rank?: number;
  backlinks?: number;
  referring_pages?: number;
  backlinks_spam_score?: number;
};

type DataForSeoTaskResult = {
  result?: Array<{
    items?: DataForSeoReferringDomain[];
  }>;
};

export class DataForSeoProvider implements SeoDataProvider {
  private async requestReferringDomains(target: string) {
    if (!env.DATAFORSEO_LOGIN || !env.DATAFORSEO_PASSWORD) {
      return [];
    }

    const response = await fetch(
      "https://api.dataforseo.com/v3/backlinks/referring_domains/live",
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${Buffer.from(
            `${env.DATAFORSEO_LOGIN}:${env.DATAFORSEO_PASSWORD}`,
          ).toString("base64")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          {
            target,
            limit: 100,
            order_by: ["rank,desc"],
            exclude_internal_backlinks: true,
            backlinks_filters: ["dofollow", "=", true],
          },
        ]),
      },
    );

    if (!response.ok) {
      throw new Error(`DataForSEO request failed with status ${response.status}`);
    }

    const payload = (await response.json()) as {
      tasks?: DataForSeoTaskResult[];
    };

    return payload.tasks?.[0]?.result?.[0]?.items ?? [];
  }

  private inferTopicalFit(candidateDomain: string, targetDomain: string) {
    const candidateParts = new Set(candidateDomain.split(/[.\-]/).filter(Boolean));
    const targetParts = targetDomain.split(/[.\-]/).filter(Boolean);
    const overlap = targetParts.filter((part) => candidateParts.has(part)).length;

    return clampScore(58 + overlap * 14);
  }

  private inferContactability(domain: string) {
    if (domain.endsWith(".io") || domain.endsWith(".co")) {
      return 78;
    }

    if (domain.endsWith(".org")) {
      return 72;
    }

    return 68;
  }

  async getBacklinkGap(input: BacklinkGapRequest) {
    if (!env.hasDataForSeo) {
      return demoData.prospects.map((prospect) => ({
        domain: prospect.domain,
        sourceUrl: prospect.sourceUrl,
        authorityScore: prospect.authorityScore,
        trafficScore: prospect.trafficScore,
        topicalFitScore: prospect.topicalFitScore,
        contactabilityScore: prospect.contactabilityScore,
        difficultyScore: prospect.difficultyScore,
        linkType: prospect.linkType,
      }));
    }

    const [ownDomains, ...competitorResults] = await Promise.all([
      this.requestReferringDomains(input.domain),
      ...input.competitors.map((competitor) => this.requestReferringDomains(competitor)),
    ]);

    const ownSet = new Set(ownDomains.map((item) => item.domain));
    const combined = new Map<string, Awaited<ReturnType<SeoDataProvider["getBacklinkGap"]>>[number]>();

    competitorResults.flat().forEach((item) => {
      if (!item.domain || ownSet.has(item.domain) || combined.has(item.domain)) {
        return;
      }

      const authorityScore = clampScore(item.rank ?? 45);
      const trafficScore = clampScore(
        Math.log10((item.backlinks ?? 1) * (item.referring_pages ?? 1) + 10) * 26,
      );
      const contactabilityScore = this.inferContactability(item.domain);
      const topicalFitScore = this.inferTopicalFit(item.domain, input.domain);
      const difficultyScore = clampScore(
        (item.backlinks_spam_score ?? 18) + Math.max(authorityScore - contactabilityScore, 0) * 0.35,
      );

      combined.set(item.domain, {
        domain: item.domain,
        sourceUrl: `https://${item.domain}`,
        authorityScore,
        trafficScore,
        topicalFitScore,
        contactabilityScore,
        difficultyScore,
        linkType:
          authorityScore > 75
            ? "digital_pr"
            : trafficScore > 60
              ? "resource_page"
              : "guest_post",
      });
    });

    return Array.from(combined.values()).slice(0, 30);
  }

  async getReferringDomains(domain: string) {
    if (!env.hasDataForSeo) {
      return [`research.${domain}`, `roundup.${domain}`, `directory.${domain}`];
    }

    const items = await this.requestReferringDomains(domain);

    return items.map((item) => item.domain).filter(Boolean);
  }
}
