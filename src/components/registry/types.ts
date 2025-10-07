import type { ComponentType } from "react";

export type AnimatedComponentMeta = {
  slug: string;
  title: string;
  day: number;
  tags: string[];
  createdAt?: string;
  description?: string;
  preview?: string;
  load: () => Promise<{ default: ComponentType<unknown> }>; // Lazy import component
  loadDemo?: () => Promise<{ default: ComponentType<unknown> }>;
}

