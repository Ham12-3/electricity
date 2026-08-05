import { describe, expect, it } from "vitest";
import { connectDcTerminals, isDcCircuitComplete } from "./dc-assembly";

describe("DC circuit connection rules", () => {
  it("rejects a positive-to-negative connection", () => expect(connectDcTerminals("battery-positive", "battery-negative", []).ok).toBe(false));
  it("allows the required route and recognises a complete circuit", () => {
    const ids = [["battery-positive", "switch-input"], ["switch-output", "resistor-input"], ["resistor-output", "lamp-positive"], ["lamp-negative", "battery-negative"]] as const;
    const connections = ids.map(([from, to], index) => {
      const attempt = connectDcTerminals(from, to, []);
      if (!attempt.ok) throw new Error(attempt.message);
      return { ...attempt.connection, id: `cable-${index}` };
    });
    expect(isDcCircuitComplete(connections)).toBe(true);
  });
});
