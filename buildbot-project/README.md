# BuildBot Companion

This is a small React + Vite project that runs the `BuildBot` visualizer component you provided. It uses Tailwind CSS for styling and `lucide-react` for icons.

Quick start (macOS / zsh):

1. Open a terminal and change to the project folder:

```bash
cd buildbot-project
```

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

The app will open at <http://localhost:5173> by default.

Notes & next steps

- This is a minimal scaffold. To connect BuildBot to real activity sources, you can:
  - Integrate GitHub via the REST or GraphQL APIs and fetch commits/events.
  - Add a VS Code extension or CLI hook to report local coding sessions.
  - Add OAuth and telemetry (e.g., Google Analytics, Plausible, or a self-hosted event collector) to track progress over time.

- For production builds, run `npm run build` and deploy the `dist/` folder to any static host (Netlify, Vercel, S3 + CloudFront, etc.).

- If you'd like, I can add persistent storage (LocalStorage or a small backend), activity importers (GitHub/VS Code), and analytics dashboards.
