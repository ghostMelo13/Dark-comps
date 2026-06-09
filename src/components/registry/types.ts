import type { ComponentType } from "react";

export type AnimatedComponentMeta = {
  type?: "component";
  slug: string;
  title: string;
  day: number;
  tags: string[];
  createdAt?: string;
  description?: string;
  preview?: string;
  load: () => Promise<{ default: ComponentType<Record<string, never>> }>; // Lazy import component
  loadDemo?: () => Promise<{ default: ComponentType<Record<string, never>> }>;
};

export type SeparatorEntry = {
  type: "separator";
  title: string;
  day: number;
};

export type RegistryEntry = AnimatedComponentMeta | SeparatorEntry;

