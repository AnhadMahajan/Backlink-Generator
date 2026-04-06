import assert from "node:assert/strict";
import { evaluatePlanUsage } from "../src/lib/billing.ts";
import { clampScore, scoreProspect } from "../src/lib/data/scoring.ts";

function run() {
  const highValue = scoreProspect({
    authorityScore: 86,
    trafficScore: 72,
    topicalFitScore: 94,
    contactabilityScore: 80,
    difficultyScore: 32,
  });

  assert.ok(highValue > 80, "high-value prospect should score above 80");

  const easier = scoreProspect({
    authorityScore: 80,
    trafficScore: 70,
    topicalFitScore: 80,
    contactabilityScore: 75,
    difficultyScore: 20,
  });

  const harder = scoreProspect({
    authorityScore: 80,
    trafficScore: 70,
    topicalFitScore: 80,
    contactabilityScore: 75,
    difficultyScore: 80,
  });

  assert.ok(easier > harder, "easier prospects should outscore harder ones");
  assert.equal(clampScore(-10), 0, "clampScore should floor negative values");
  assert.equal(clampScore(140), 100, "clampScore should cap scores at 100");

  const starter = evaluatePlanUsage("starter", {
    clients: 2,
    prospects: 1200,
    outreachSeats: 1,
  });
  assert.equal(starter.clientsOk, true, "starter client limit should pass");
  assert.equal(starter.prospectsOk, true, "starter prospect limit should pass");
  assert.equal(starter.outreachOk, true, "starter outreach seat limit should pass");

  const growth = evaluatePlanUsage("growth", {
    clients: 4,
    prospects: 4000,
    outreachSeats: 12,
  });
  assert.equal(growth.outreachOk, false, "growth outreach seats above limit should fail");

  console.log("Smoke tests passed.");
}

run();
