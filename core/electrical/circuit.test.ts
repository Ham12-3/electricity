import { describe, expect, it } from "vitest";
import { calculateDcCircuit } from "./circuit";

describe("basic DC circuit", () => {
  it("does not conduct through an open switch", () => expect(calculateDcCircuit({ sourceVoltage: 12, resistance: 120, switchClosed: false }).current).toBe(0));
  it("calculates current and lamp state", () => {
    const result = calculateDcCircuit({ sourceVoltage: 12, resistance: 120, switchClosed: true });
    expect(result.current).toBeCloseTo(0.1); expect(result.lampOn).toBe(true); expect(result.power).toBeCloseTo(1.2);
  });
  it("trips on an excessive current", () => expect(calculateDcCircuit({ sourceVoltage: 12, resistance: 1, switchClosed: true }).breakerTripped).toBe(true));
});
