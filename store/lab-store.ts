"use client";
import { create } from "zustand";
import { calculateDcCircuit } from "@/core/electrical/circuit";
import { connectDcTerminals, isDcCircuitComplete } from "@/core/connections/dc-assembly";
import type { CircuitReadings, ElectricalConnection } from "@/core/electrical/types";

type LabStore = {
  switchClosed: boolean; fault: boolean; meterAttached: boolean; selected: string; readings: CircuitReadings;
  connections: ElectricalConnection[]; selectedTerminalId: string | null; connectionMessage: string;
  toggleSwitch: () => void; toggleFault: () => void; attachMeter: () => void; select: (id: string) => void;
  selectTerminal: (id: string) => void; disconnectLast: () => void; reset: () => void;
};
const makeReadings = (switchClosed: boolean, fault: boolean, connections: ElectricalConnection[]) => calculateDcCircuit({ sourceVoltage: 12, resistance: 120, switchClosed, circuitComplete: isDcCircuitComplete(connections), fault });
export const useLabStore = create<LabStore>((set, get) => ({
  switchClosed: false, fault: false, meterAttached: false, selected: "lamp", connections: [], selectedTerminalId: null,
  connectionMessage: "Select a terminal, then choose its compatible partner.", readings: makeReadings(false, false, []),
  toggleSwitch: () => { const { switchClosed, fault, connections } = get(); const next = !switchClosed; set({ switchClosed: next, readings: makeReadings(next, fault, connections) }); },
  toggleFault: () => { const { switchClosed, fault, connections } = get(); const next = !fault; set({ fault: next, readings: makeReadings(switchClosed, next, connections) }); },
  attachMeter: () => set({ meterAttached: true, selected: "meter" }), select: (selected) => set({ selected }),
  selectTerminal: (id) => {
    const { selectedTerminalId, connections, switchClosed, fault } = get();
    if (!selectedTerminalId) { set({ selectedTerminalId: id, connectionMessage: "Terminal selected. Choose the terminal at the other end of this cable." }); return; }
    const attempt = connectDcTerminals(selectedTerminalId, id, connections);
    if (!attempt.ok) { set({ selectedTerminalId: null, connectionMessage: attempt.message }); return; }
    const nextConnections = [...connections, attempt.connection];
    set({ connections: nextConnections, selectedTerminalId: null, connectionMessage: attempt.message, readings: makeReadings(switchClosed, fault, nextConnections) });
  },
  disconnectLast: () => { const { connections, switchClosed, fault } = get(); const nextConnections = connections.slice(0, -1); set({ connections: nextConnections, selectedTerminalId: null, connectionMessage: connections.length ? "Removed the most recent cable connection." : "There are no cables to remove.", readings: makeReadings(switchClosed, fault, nextConnections) }); },
  reset: () => set({ switchClosed: false, fault: false, meterAttached: false, selected: "lamp", connections: [], selectedTerminalId: null, connectionMessage: "Assembly reset. Start with Battery B1 positive.", readings: makeReadings(false, false, []) })
}));
