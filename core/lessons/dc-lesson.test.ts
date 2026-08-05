import { describe, expect, it } from "vitest";
import { calculateDcCircuit } from "@/core/electrical/circuit";
import { dcLessonStep, evaluateDcLesson } from "./dc-lesson";

describe("DC guided practical validation", () => {
  it("requires operating the isolator before the learner can advance", () => {
    const readings = calculateDcCircuit({ sourceVoltage: 12, resistance: 120, switchClosed: false });
    expect(dcLessonStep({ circuitComplete: true, switchClosed: false, meterAttached: false, readings })).toBe(0);
  });
  it("only completes after a live measurement", () => {
    const readings = calculateDcCircuit({ sourceVoltage: 12, resistance: 120, switchClosed: true });
    expect(evaluateDcLesson({ circuitComplete: true, switchClosed: true, meterAttached: false, readings }).complete).toBe(false);
    expect(evaluateDcLesson({ circuitComplete: true, switchClosed: true, meterAttached: true, readings }).complete).toBe(true);
  });
});
