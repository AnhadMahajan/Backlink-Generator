export type PlanKey = "starter" | "growth" | "scale";

export const planLimits: Record<
  PlanKey,
  { maxClients: number; maxProspects: number; maxOutreachSeats: number }
> = {
  starter: { maxClients: 3, maxProspects: 2500, maxOutreachSeats: 2 },
  growth: { maxClients: 10, maxProspects: 10000, maxOutreachSeats: 8 },
  scale: { maxClients: Number.POSITIVE_INFINITY, maxProspects: 40000, maxOutreachSeats: 20 },
};

export function evaluatePlanUsage(
  plan: PlanKey,
  usage: { clients: number; prospects: number; outreachSeats: number },
) {
  const limits = planLimits[plan];

  return {
    clientsOk: usage.clients <= limits.maxClients,
    prospectsOk: usage.prospects <= limits.maxProspects,
    outreachOk: usage.outreachSeats <= limits.maxOutreachSeats,
    limits,
  };
}
