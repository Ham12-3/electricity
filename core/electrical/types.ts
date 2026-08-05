export type TerminalType = "DC_POSITIVE" | "DC_NEGATIVE" | "AC_L1" | "AC_L2" | "AC_L3" | "AC_NEUTRAL" | "PROTECTIVE_EARTH" | "MEASUREMENT";
export type EquipmentKind = "battery" | "switch" | "resistor" | "lamp" | "meter" | "generator" | "transformer" | "breaker" | "motor";
export type ComponentState = "energised" | "isolated" | "fault" | "open" | "closed";

export interface ElectricalTerminal {
  id: string; componentId: string; type: TerminalType; nominalVoltage: number; maxCurrent: number;
  position: [number, number, number]; connected: boolean; compatibleWith: TerminalType[]; energised: boolean;
}

export interface LabComponent {
  id: string; name: string; kind: EquipmentKind; position: [number, number, number]; rating: string;
  terminals: ElectricalTerminal[]; state: ComponentState; resistance?: number;
}

export interface ElectricalConnection { id: string; fromTerminalId: string; toTerminalId: string; type: "dc" | "phase"; }

export interface CircuitReadings {
  voltage: number; current: number; resistance: number; power: number; frequency: number; lampOn: boolean; breakerTripped: boolean;
}

export interface LessonModule { id: string; title: string; track: string; duration: string; difficulty: "Foundation" | "Intermediate" | "Advanced"; objective: string; }
