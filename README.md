# GridLab 3D

Interactive electrical engineering learning platform. The current prototype includes a functioning DC laboratory with terminal-by-terminal cable assembly, state-validated guided steps and virtual measurement, a deterministic grid protection trainer at `/grid`, procedural 3D equipment, and a dashboard/learning catalogue.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`. Run calculation tests with `npm test` and create a production build with `npm run build`.

See [architecture notes](docs/ARCHITECTURE.md) for boundaries, asset placement and known simulation limitations.
