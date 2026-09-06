# Rhea Atlas

**Make invisible pressure visible.**

Rhea Atlas is a web operations instrument for the Rhea agent ecosystem: service status, competing answers, agent messages, workflows, research, and a three-dimensional view of changing state.

A queue grows. A conversation goes quiet. A health indicator stays green. The interesting question is how those events connect. Atlas brings their signals into one place so the operator can follow the question beyond the first reassuring number.

**Current form:** a Next.js / React client with six registered command-centre routes, procedural graphics, polling, and server-sent events. Useful data and successful actions depend on the configured backend. Some visual metrics are derived from other values; they need interpretation.

## Learn to read the instrument

Topology asks which things are connected. Geometry gives those relationships a measurable shape: positions, distances, or costs, according to a chosen model. Flow asks what actually moves through the connections.

Those distinctions matter when looking at a beautiful graph. A bright edge might represent a relationship, a count, or a designer's choice. It becomes evidence about traffic only when an observation and a defined mapping support that reading. Atlas is a place to make those mappings visible and worth questioning.

Today, [the synchronization hook](src/hooks/useAtlasSync.ts) reads service health and projection data. Its D-Metric prefers supplied fields but can fall back to a formula based on audit-record count; island complexity also uses that count. Neither is an independent measurement of network curvature or an attack detector.

## Inside the window

| Route | What you can explore |
|---|---|
| `/cc` | Agent status, Tribunal requests, radio, history, office messages, NDI status |
| `/cc/automation` | Workflow construction and requests to execute workflows |
| `/cc/decisions` | Decision and architecture-record views |
| `/cc/papers` | Research documents and analysis requests |
| `/cc/graphics` | Graphics and media controls |
| `/cc/wallet` | Credit, cost, and wallet-related views |

These are [six client route registrations](src/plugins/index.ts), each with its own service dependencies. Several screens can submit requests or change remote state; Atlas is an operations interface as well as a display.

```text
Browser
  ├── visual state ← health / projection polling + event stream
  └── command-centre routes ↔ configured Rhea services
```

[useAtlasSync](src/hooks/useAtlasSync.ts) polls health/projection endpoints every 5 seconds and Aletheia statistics every 30 seconds, alongside the `/ui/events` event stream. [The shared store](src/store/useAtlasStore.ts) holds the visual state. [The command centre](src/app/cc/page.tsx) contains its own service calls.

## Run the web client

From this checkout, with Node.js 20+:

```bash
npm ci
npm run dev
```

Open [the Atlas view](http://localhost:3000) or [the command centre](http://localhost:3000/cc). For a production build, use `npm run build`, then `npm run start`. The scripts and dependency versions live in [package.json](package.json).

Create `.env.local` if you need different service addresses:

| Variable | Default |
|---|---|
| `NEXT_PUBLIC_RHEA_API` | `http://localhost:8000` |
| `NEXT_PUBLIC_TRIBUNAL_API` | The Rhea API base followed by `/api` |
| `NEXT_PUBLIC_CC_API` | `http://localhost:8400` |
| `NEXT_PUBLIC_TRIBUNAL_API_KEY` | Empty |
| `NEXT_PUBLIC_CC_API_KEY` | `dev-bypass` |

**Every `NEXT_PUBLIC_*` value is exposed to the browser. Do not put private service credentials in these variables.** The `dev-bypass` value is a development fallback in the client, not proof of authorized access or an authentication setup for production. See [shared configuration](src/lib/config.ts) and [CC configuration](src/app/cc/page.tsx).

A running page establishes the frontend. Check its connected services separately before treating displayed state as current or a submitted request as completed.

## Extend the view

Add a page under `src/app/cc/<id>/page.tsx`, register it in [the plugin registry](src/plugins/index.ts), and add its navigation entry in [the command centre](src/app/cc/page.tsx). Give every new visual an answer to three questions: where did the value come from, how old is it, and what does its shape mean?

The ambition is an instrument that makes complex systems legible enough to challenge. Красота должна выдерживать вопросы.

## The surrounding system

Start at [the Rhea family entrance](https://blueshoes.space/rhea/).

- [Rhea / Tribunal](https://github.com/timelabs-npo/rhea-project) provides the coordination and service work this client addresses.
- [Rhea Play](https://github.com/timelabs-npo/rhea-play) carries operations into a native macOS window.
- [Rhea CLI](https://github.com/timelabs-npo/rhea-cli) puts service requests within reach of the terminal.
- [Blueshoes](https://github.com/timelabs-npo/Blueshoes) investigates network paths and flow; an Atlas picture does not establish its routing capabilities.
