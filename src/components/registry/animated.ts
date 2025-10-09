import { AnimatedComponentMeta } from "./types";

export const darkRegistry: AnimatedComponentMeta[] = [
  {
    slug: "dark1",
    title: "Tubelight Accordion",
    description: "A dark themed accordion with a tublight effect",
    day: 1,
    tags: ["motion", "background"],
    createdAt: "2025-10-01",
    load: () => import("../animated/dark1/index"),
  },
  {
    slug: "dark2",
    title: "Animated Checkbox",
    day: 2,
    tags: ["motion", "background"],
    createdAt: "2025-10-02",
    load: () => import("../animated/dark2/index"),
  },
  {
    slug: "dark3",
    title: "Verical Navigation",
    day: 3,
    tags: ["motion", "background"],
    createdAt: "2025-10-03",
    load: () => import("../animated/dark3/index"),
  },
  {
    slug: "dark4",
    title: "Magnetic Fillings Card",
    day: 4,
    tags: ["motion", "background"],
    createdAt: "2025-10-04",
    load: () => import("../animated/dark4/index"),
  },
  {
    slug: "dark5",
    title: "Paper Shader",
    day: 5,
    tags: ["motion", "background"],
    createdAt: "2025-10-05",
    load: () => import("../animated/dark5/index"),
  },
  {
    slug: "dark6",
    title: "Trash Interaction",
    day: 6,
    tags: ["motion", "background"],
    createdAt: "2025-10-06",
    load: () => import("../animated/dark6/index"),
  },
  {
    slug: "dark7",
    title: "Animated Number",
    day: 7,
    tags: ["motion", "background"],
    createdAt: "2025-10-07",
    load: () => import("../animated/dark7/index"),
  },
  {
    slug: "dark8",
    title: "Huly CTA Button",
    day: 8,
    tags: ["motion", "background"],
    createdAt: "2025-10-08",
    load: () => import("../animated/dark8/index"),
  },
  {
    slug: "dark9",
    title: "Gooey Popover",
    day: 9,
    tags: ["motion", "background"],
    createdAt: "2025-10-09",
    load: () => import("../animated/dark9/index"),
  },
  {
    slug: "dark10",
    title: "Motion Cursor",
    day: 10,
    tags: ["motion", "background"],
    createdAt: "2025-10-10",
    load: () => import("../animated/dark10/index"),
  },
  {
    slug: "dark11",
    title: "Multi Step Loader",
    day: 11,
    tags: ["motion", "background"],
    createdAt: "2025-10-1",
    load: () => import("../animated/dark11/index"),
  },
];

export const darkComponentsBySlug = Object.fromEntries(
  darkRegistry.map((c) => [c.slug, c])
) as Record<string, AnimatedComponentMeta>;
