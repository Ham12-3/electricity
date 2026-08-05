import { describe, expect, it } from "vitest";
import { simulateTrainingGrid } from "./grid";

describe("training grid protection", () => {
  it("supplies the feeder through a closed breaker", () => expect(simulateTrainingGrid({ sourceOnline: true, breakerClosed: true, faultApplied: false, loadMw: 3.2 }).healthyLoadMw).toBe(3.2));
  it("trips and isolates a faulted feeder", () => {
    const result = simulateTrainingGrid({ sourceOnline: true, breakerClosed: true, faultApplied: true, loadMw: 3.2 });
    expect(result).toMatchObject({ relayTrip: true, feederEnergised: false, healthyLoadMw: 0 });
  });
});
