import type { CircuitReadings, ElectricalTerminal, TerminalType } from "./types";

export function areTerminalsCompatible(a: ElectricalTerminal, b: ElectricalTerminal): boolean {
  if (a.componentId === b.componentId || a.connected || b.connected) return false;
  return a.compatibleWith.includes(b.type) && b.compatibleWith.includes(a.type);
}

export function calculateDcCircuit({ sourceVoltage, resistance, switchClosed, circuitComplete = true, fault = false }: { sourceVoltage: number; resistance: number; switchClosed: boolean; circuitComplete?: boolean; fault?: boolean }): CircuitReadings {
  const effectiveResistance = fault ? 0.05 : resistance;
  const current = switchClosed && circuitComplete ? sourceVoltage / effectiveResistance : 0;
  const breakerTripped = current > 5;
  const liveCurrent = breakerTripped ? 0 : current;
  return { voltage: switchClosed && circuitComplete && !breakerTripped ? sourceVoltage : 0, current: liveCurrent, resistance: effectiveResistance, power: (switchClosed && circuitComplete && !breakerTripped) ? sourceVoltage * liveCurrent : 0, frequency: 0, lampOn: liveCurrent > 0.03, breakerTripped };
}

export const phaseLabel: Record<TerminalType, string> = {
  DC_POSITIVE: "DC +", DC_NEGATIVE: "DC −", AC_L1: "L1", AC_L2: "L2", AC_L3: "L3", AC_NEUTRAL: "N", PROTECTIVE_EARTH: "PE", MEASUREMENT: "MEAS"
};
