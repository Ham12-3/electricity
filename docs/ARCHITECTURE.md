# GridLab 3D architecture

## Current implementation

The application is a Next.js App Router shell with independent UI, simulation, and 3D layers. The working `/lab` DC circuit uses Zustand for user actions; `core/electrical/circuit.ts` deterministically calculates state; the React Three Fiber scene only renders that state. The `/grid` trainer uses the separate `core/simulation/grid.ts` protection model and a clear single-line operational view.

## Boundaries

- `core/electrical`: typed terminals and pure electrical calculations. No React or Three.js imports.
- `core/connections`: terminal manifests and connection validation. The DC assembly validates conductor type, duplicate/busy terminals, same-component wiring, and the practical's intended route before adding a cable.
- `core/lessons`: lesson/module seed data plus state validators. The DC practical validates the switch position, lamp response and simulated meter reading; it does not advance merely from button order.
- `store`: user interaction and render-facing state.
- `components/lab-scene.tsx`: procedural meshes, camera, and visual mapping.
- `components`: App Router interface shells only.

## Asset and scale plan

Put GLB/GLTF assets under `public/models`, textures under `public/textures`, environment maps under `public/environment`, and optional modelling references under `public/reference-images`. Each new model needs a manifest entry with its terminals, ratings and supported interaction hooks. Scene routes should lazy-load models and use instancing for repeated conductors/insulators.

## Simulation limitations

The first prototype handles a controlled DC series circuit, a virtual DC-voltage verification, a simple overcurrent trip, and a basic generator-breaker-busbar-feeder protection exercise. It is intentionally not a professional load-flow, arc-flash, relay coordination, or safety analysis package. Do not use it to decide real-world switching or installation work.

## Adding a component or lesson

Define the typed terminal/rating data in `core/electrical`, add a simulation adapter with tests, then add its procedural/GLTF renderer. Add any permitted terminal-pair rules to `core/connections`; the user interface must use the validator result rather than assume a cable is valid. Lessons should define objective state predicates and validate these against the simulation output, never against button clicks alone.
