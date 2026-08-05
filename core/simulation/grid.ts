export interface GridSimulationInput { sourceOnline: boolean; breakerClosed: boolean; faultApplied: boolean; loadMw: number; }
export interface GridSimulationResult { busbarEnergised: boolean; feederEnergised: boolean; relayTrip: boolean; sourceMw: number; healthyLoadMw: number; status: "isolated" | "energised" | "tripped"; }

export function simulateTrainingGrid(input: GridSimulationInput): GridSimulationResult {
  const busbarEnergised = input.sourceOnline && input.breakerClosed;
  const relayTrip = busbarEnergised && input.faultApplied;
  const feederEnergised = busbarEnergised && !relayTrip;
  const healthyLoadMw = feederEnergised ? input.loadMw : 0;
  return { busbarEnergised, feederEnergised, relayTrip, sourceMw: healthyLoadMw, healthyLoadMw, status: relayTrip ? "tripped" : feederEnergised ? "energised" : "isolated" };
}
