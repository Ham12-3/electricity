import type { ElectricalConnection, TerminalType } from "@/core/electrical/types";

export interface DcTerminal { id: string; componentId: string; componentName: string; label: string; type: TerminalType; }

export const dcTerminals: DcTerminal[] = [
  { id: "battery-positive", componentId: "battery", componentName: "Battery B1", label: "+ 12 V", type: "DC_POSITIVE" },
  { id: "battery-negative", componentId: "battery", componentName: "Battery B1", label: "− return", type: "DC_NEGATIVE" },
  { id: "switch-input", componentId: "switch", componentName: "Isolator S1", label: "IN", type: "DC_POSITIVE" },
  { id: "switch-output", componentId: "switch", componentName: "Isolator S1", label: "OUT", type: "DC_POSITIVE" },
  { id: "resistor-input", componentId: "resistor", componentName: "Resistor R1", label: "IN", type: "DC_POSITIVE" },
  { id: "resistor-output", componentId: "resistor", componentName: "Resistor R1", label: "OUT", type: "DC_POSITIVE" },
  { id: "lamp-positive", componentId: "lamp", componentName: "Lamp H1", label: "+", type: "DC_POSITIVE" },
  { id: "lamp-negative", componentId: "lamp", componentName: "Lamp H1", label: "−", type: "DC_NEGATIVE" },
];

const requiredPairs = [
  ["battery-positive", "switch-input"], ["switch-output", "resistor-input"], ["resistor-output", "lamp-positive"], ["lamp-negative", "battery-negative"],
] as const;
const terminalById = new Map(dcTerminals.map((terminal) => [terminal.id, terminal]));
const key = (a: string, b: string) => [a, b].sort().join("::");
const requiredConnectionKeys = new Set(requiredPairs.map(([a, b]) => key(a, b)));

export type ConnectionAttempt = { ok: true; connection: ElectricalConnection; message: string } | { ok: false; message: string };
export function connectDcTerminals(fromId: string, toId: string, connections: ElectricalConnection[]): ConnectionAttempt {
  const from = terminalById.get(fromId); const to = terminalById.get(toId);
  if (!from || !to) return { ok: false, message: "That terminal is not part of this assembly." };
  if (from.id === to.id) return { ok: false, message: "Choose a second terminal to make a cable connection." };
  if (from.componentId === to.componentId) return { ok: false, message: "A cable cannot connect two terminals on the same component." };
  if (connections.some((connection) => connection.fromTerminalId === fromId || connection.toTerminalId === fromId || connection.fromTerminalId === toId || connection.toTerminalId === toId)) return { ok: false, message: "One of these terminals already has a cable. Disconnect it before rewiring." };
  if (from.type !== to.type) return { ok: false, message: "These terminals use different conductor types. Keep the positive path and return path separate." };
  if (!requiredConnectionKeys.has(key(fromId, toId))) return { ok: false, message: "These terminals are the same type but are not the intended route for this practical." };
  return { ok: true, connection: { id: `cable-${connections.length + 1}`, fromTerminalId: fromId, toTerminalId: toId, type: "dc" }, message: `Connected ${from.componentName} ${from.label} to ${to.componentName} ${to.label}.` };
}
export function isDcCircuitComplete(connections: ElectricalConnection[]): boolean {
  return connections.length === requiredPairs.length && connections.every((connection) => requiredConnectionKeys.has(key(connection.fromTerminalId, connection.toTerminalId)));
}
