import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { clampScore, scoreProspect } from "@/lib/data/scoring";

describe("scoreProspect", () => {
  it("rewards high-authority, high-fit prospects", () => {
    const highValue = scoreProspect({
      authorityScore: 86,
      trafficScore: 72,
      topicalFitScore: 94,
      contactabilityScore: 80,
      difficultyScore: 32,
    });

    assert.ok(highValue > 80);
  });

  it("penalizes difficult prospects", () => {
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

    assert.ok(easier > harder);
  });
});

describe("clampScore", () => {
  it("keeps values inside the 0-100 range", () => {
    assert.equal(clampScore(-10), 0);
    assert.equal(clampScore(140), 100);
  });
});
