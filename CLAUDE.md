# Rhea Atlas — Claude Context

## Project
- Rhea Atlas: plugin-based web ops UI for the Rhea multi-model advisory system
- Stack: Next.js 15 (App Router), React 19, Three.js, Zustand 4, Tailwind CSS 3, TypeScript 5
- Backend: `tribunal_api.py` on `:8400` (agent status, radio, tribunal, office, NDI)
- Backend: Rhea gateway (Themis) on `:8000` (health, D-Metric, Aletheia stats)

## Key Files
- `src/plugins/index.ts` — plugin registry; all CC sub-routes register here
- `src/lib/config.ts` — environment-aware API base URLs (no secrets here)
- `src/store/useAtlasStore.ts` — global state: islands, D-Metric, providers, Aletheia stats
- `src/store/useWhisperStore.ts` — mood detection + whisper queue
- `src/hooks/useAtlasSync.ts` — polling loop: health, SSE events, Aletheia stats
- `src/app/cc/page.tsx` — Command Centre (agents, tribunal, radio, history, office, NDI)
- `src/components/HyperionBar.tsx` — top nav bar
- `src/components/MnemosyneWhisper.tsx` — ambient mood overlay

## Architecture Rules
- Shell (`layout.tsx` + `HyperionBar` + `MnemosyneWhisper`) must stay thin — no business logic
- All plugins register in `src/plugins/index.ts` via `registerPlugin()`
- Each plugin is a standard Next.js App Router page under `src/app/cc/<id>/page.tsx`
- Plugins must be lazy-loaded with `React.lazy(() => import(...))`
- State goes in `useAtlasStore` (global) or a plugin-local Zustand store
- No direct `fetch` calls in components — use hooks or server actions
- API keys come from env vars prefixed `NEXT_PUBLIC_` — never hardcode

## Adding a Plugin
1. Create `src/app/cc/<id>/page.tsx`
2. Register in `src/plugins/index.ts` with `registerPlugin({ id, name, route, component })`
3. Add `<Link href="/cc/<id>">` in `src/app/cc/page.tsx` tab bar

## Commands
- `npm install` — install deps
- `npm run dev` — dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — ESLint check

## Constraints
- NEVER commit `.env`, `.env.local`, API keys, or secrets
- NEVER import backend-only modules (Python, Node crypto) in client components
- Keep `'use client'` directives at the top of any component using hooks or browser APIs
- Three.js components must use `@react-three/fiber` Canvas — no direct DOM manipulation
- `useAtlasSync` runs a polling loop — do not duplicate fetch calls in components
