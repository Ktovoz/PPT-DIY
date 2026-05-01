import type { ComponentType } from 'react';

const modules = import.meta.glob<{ default: ComponentType }>(
  './[0-9][0-9][0-9]-*.tsx',
  { eager: true },
);

const sorted = Object.entries(modules).sort(([a], [b]) => a.localeCompare(b));

export const slides: ComponentType[] = sorted.map(([, mod]) => mod.default);
