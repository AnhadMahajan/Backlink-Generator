export type BacklinkGapRequest = {
  domain: string;
  competitors: string[];
};

export type BacklinkProspectResult = {
  domain: string;
  sourceUrl: string;
  authorityScore: number;
  trafficScore: number;
  topicalFitScore: number;
  contactabilityScore: number;
  difficultyScore: number;
  linkType: "guest_post" | "resource_page" | "digital_pr" | "broken_link";
};

export type ContactResult = {
  name: string;
  role: string;
  email: string;
  confidence: number;
};

export interface SeoDataProvider {
  getBacklinkGap(input: BacklinkGapRequest): Promise<BacklinkProspectResult[]>;
  getReferringDomains(domain: string): Promise<string[]>;
}

export interface ContactProvider {
  findContacts(domainOrUrl: string): Promise<ContactResult[]>;
}

export interface MailboxProvider {
  connectInbox(input: {
    provider?: string;
    loginHint?: string;
    redirectUri: string;
    state: string;
  }): Promise<{ authorizationUrl: string }>;
  exchangeCodeForToken(input: {
    code: string;
    redirectUri: string;
  }): Promise<{ grantId: string; email?: string }>;
  sendSequenceStep(input: {
    to: string;
    subject: string;
    html: string;
  }): Promise<{ providerMessageId: string; accepted: boolean }>;
  syncReplies(): Promise<{ syncedMessages: number }>;
}
