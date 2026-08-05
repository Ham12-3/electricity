import type { CircuitReadings } from "@/core/electrical/types";

export type DcLessonStep = 0 | 1 | 2 | 3;

export interface DcLessonState {
  circuitComplete: boolean;
  switchClosed: boolean;
  meterAttached: boolean;
  readings: CircuitReadings;
}

export interface LessonEvaluation {
  complete: boolean;
  instruction: string;
  feedback: string;
}

export function evaluateDcLesson(state: DcLessonState): LessonEvaluation {
  if (!state.circuitComplete) return { complete: false, instruction: "Wire the circuit from B1 positive through S1, R1 and H1, then return to B1 negative.", feedback: "The circuit has no complete conductive path yet. Select terminals in the wiring bench to make each cable." };
  if (!state.switchClosed) return { complete: false, instruction: "Close isolator S1 to energise the circuit.", feedback: "The isolator is open, so there is no complete current path." };
  if (!state.readings.lampOn) return { complete: false, instruction: "Inspect the lamp and circuit path.", feedback: "The source is energised but the load is not receiving valid current." };
  if (!state.meterAttached) return { complete: false, instruction: "Use the virtual meter to confirm the source voltage.", feedback: "A practical must include a measurement from the live circuit." };
  return { complete: true, instruction: "Practical complete — record the measured values.", feedback: "You created a complete circuit and verified the voltage under load." };
}

export function dcLessonStep(state: DcLessonState): DcLessonStep {
  if (!state.circuitComplete) return 0;
  if (!state.switchClosed) return 0;
  if (!state.readings.lampOn) return 1;
  if (!state.meterAttached) return 2;
  return 3;
}
