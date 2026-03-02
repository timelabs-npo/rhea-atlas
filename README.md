# Rhea Atlas

Plugin-based web operations UI for the Rhea multi-model advisory system.
Built with Next.js 15, React 19, Three.js, Zustand, and Tailwind CSS.

## What is Atlas

Atlas is the primary web frontend for the Rhea platform. It provides:

- **Command Centre** (`/cc`) — live agent monitoring, tribunal queries, radio feed, office messages, NDI status
- **3D visualization shell** — Three.js island scene driven by real-time D-Metric from the backend
- **Mnemosyne Whisper** — mood-aware ambient message overlay (entering/focused/frustrated/triumphant/idle/departing)
- **Hyperion Bar** — top navigation bar with live provider count, Redis status, D-Metric
- **Aletheia stats** — proof count and ontology coverage pulled from the Aletheia knowledge pipeline

## Architecture

```
Shell (layout.tsx + HyperionBar + MnemosyneWhisper)
  └── Plugin registry (src/plugins/index.ts)
        ├── console     /cc          CommandCentre component
        ├── automation  /cc/automation
        ├── decisions   /cc/decisions
        ├── papers      /cc/papers
        ├── graphics    /cc/graphics
        └── wallet      /cc/wallet

State
  useAtlasStore  — islands, D-Metric, provider count, Redis status, Aletheia stats
  useWhisperStore — mood detection, whisper queue, auto-dismiss

Data sync
  useAtlasSync   — polls /health + /ui/atlas + SSE /ui/events every 5 s
                   polls /aletheia/stats every 30 s
```

## How to create a plugin

1. Create your page at `src/app/cc/<plugin-id>/page.tsx` (standard Next.js App Router page).
2. Register it in `src/plugins/index.ts`:

```typescript
import React from 'react';
import { registerPlugin } from '@/plugins';

registerPlugin({
  id: 'my-plugin',
  name: 'My Plugin',
  route: '/cc/my-plugin',
  icon: 'star',                          // icon hint for nav UI
  component: React.lazy(() => import('../app/cc/my-plugin/page')),
  storeSlice: { myKey: 'initialValue' }, // optional Zustand slice data
});
```

3. Add a `<Link href="/cc/my-plugin">` entry in the tab bar inside `src/app/cc/page.tsx` if you want it visible in the Command Centre nav.

Plugins are lazy-loaded: the shell fetches each chunk only when the user navigates to that route.

## Current plugins

| ID | Route | Description |
|----|-------|-------------|
| console | /cc | Live agent monitor, tribunal query, radio feed, office messages, NDI |
| automation | /cc/automation | Scheduled task automation |
| decisions | /cc/decisions | ADR viewer (Architecture Decision Records) |
| papers | /cc/papers | Research paper viewer backed by Aletheia pipeline |
| graphics | /cc/graphics | NDI & media output control |
| wallet | /cc/wallet | Token budget and cost tracking |

## Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `NEXT_PUBLIC_RHEA_API` | `http://localhost:8000` | Rhea API gateway (Themis) |
| `NEXT_PUBLIC_TRIBUNAL_API` | `{RHEA_API}/api` | Tribunal sub-path |
| `NEXT_PUBLIC_TRIBUNAL_API_KEY` | `` | Bearer token for tribunal |
| `NEXT_PUBLIC_CC_API` | `http://localhost:8400` | tribunal_api.py direct port |
| `NEXT_PUBLIC_CC_API_KEY` | `dev-bypass` | API key for CC endpoints |

Copy `.env.local.example` (create one from the table above) and fill in real values for production.

## Build and run

```bash
npm install
npm run dev        # localhost:3000
npm run build      # production build
npm run start      # serve production build
npm run lint       # ESLint
```

Requires Node 20+.

## Backend dependency

Atlas talks to `tribunal_api.py` (default `:8400`) for agent status, radio feed, history, office messages, and tribunal queries. It also polls Themis (`:8000`) for health metrics and the Aletheia knowledge pipeline for proof counts. The app renders gracefully when the backend is offline — all data panels show empty states without crashing.

## Tech stack

- Next.js 15 (App Router)
- React 19
- Three.js + @react-three/fiber + @react-three/drei
- Zustand 4 (with immer + devtools + persist middleware)
- Framer Motion 12
- Tailwind CSS 3
- @xyflow/react (node graph)
- pdfjs-dist (paper viewer)
- TypeScript 5
