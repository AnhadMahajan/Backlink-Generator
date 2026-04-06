import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { evaluatePlanUsage } from "@/lib/billing";

describe("evaluatePlanUsage", () => {
  it("passes usage inside starter plan limits", () => {
    const result = evaluatePlanUsage("starter", {
      clients: 2,
      prospects: 1200,
      outreachSeats: 1,
    });

    assert.equal(result.clientsOk, true);
    assert.equal(result.prospectsOk, true);
    assert.equal(result.outreachOk, true);
  });

  it("flags usage above growth seat limits", () => {
    const result = evaluatePlanUsage("growth", {
      clients: 4,
      prospects: 4000,
      outreachSeats: 12,
    });

    assert.equal(result.clientsOk, true);
    assert.equal(result.prospectsOk, true);
    assert.equal(result.outreachOk, false);
  });
});
