import type { LessonModule } from "@/core/electrical/types";
export const modules: LessonModule[] = [
  { id: "dc", title: "Basic DC circuit", track: "Foundation circuits", duration: "18 min", difficulty: "Foundation", objective: "Build and measure a controlled lamp circuit." },
  { id: "consumer", title: "Domestic consumer unit", track: "Distribution", duration: "32 min", difficulty: "Intermediate", objective: "Identify supply conductors and test safe isolation." },
  { id: "motor", title: "Three-phase motor", track: "Motor control", duration: "28 min", difficulty: "Intermediate", objective: "Operate a protected DOL motor starter." },
  { id: "transformer", title: "Transformer operation", track: "Power systems", duration: "25 min", difficulty: "Foundation", objective: "Compare turns ratio, voltage and load current." },
  { id: "substation", title: "Electrical substation", track: "Transmission", duration: "40 min", difficulty: "Advanced", objective: "Follow an interlocked energisation sequence." },
  { id: "protection", title: "Grid fault & protection", track: "Protection", duration: "35 min", difficulty: "Advanced", objective: "Locate a fault and restore healthy feeders." }
];
