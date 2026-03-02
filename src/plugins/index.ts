import React from 'react';

// Plugin interface for Atlas route modules
export interface AtlasPlugin {
  id: string;
  name: string;
  route: string;
  icon?: string;
  component: React.LazyExoticComponent<React.ComponentType>;
  storeSlice?: Record<string, unknown>;
}

// Plugin registry - plugins register here at build time
const plugins: AtlasPlugin[] = [];

export function registerPlugin(plugin: AtlasPlugin) {
  plugins.push(plugin);
}

export function getPlugins(): AtlasPlugin[] {
  return [...plugins];
}

// ─── Built-in plugin registrations ────────────────────────────────────
//
// Each sub-route under /cc is treated as a plugin. They are lazy-loaded
// so the shell stays lean and each plugin's chunk is only fetched when
// the user navigates to it.
//
// To add a new plugin:
//   1. Create src/app/cc/<your-plugin>/page.tsx
//   2. Add a registerPlugin() call below
//   3. Add a Link in src/app/cc/page.tsx tab bar (or let HyperionBar pick it up)

registerPlugin({
  id: 'console',
  name: 'Console',
  route: '/cc',
  icon: 'terminal',
  component: React.lazy(() => import('../app/cc/page')),
});

registerPlugin({
  id: 'automation',
  name: 'Automation',
  route: '/cc/automation',
  icon: 'cpu',
  component: React.lazy(() => import('../app/cc/automation/page')),
});

registerPlugin({
  id: 'decisions',
  name: 'Decisions',
  route: '/cc/decisions',
  icon: 'scale',
  component: React.lazy(() => import('../app/cc/decisions/page')),
});

registerPlugin({
  id: 'papers',
  name: 'Papers',
  route: '/cc/papers',
  icon: 'file-text',
  component: React.lazy(() => import('../app/cc/papers/page')),
});

registerPlugin({
  id: 'graphics',
  name: 'Graphics',
  route: '/cc/graphics',
  icon: 'image',
  component: React.lazy(() => import('../app/cc/graphics/page')),
});

registerPlugin({
  id: 'wallet',
  name: 'Wallet',
  route: '/cc/wallet',
  icon: 'credit-card',
  component: React.lazy(() => import('../app/cc/wallet/page')),
});
