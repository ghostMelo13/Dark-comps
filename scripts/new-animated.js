#!/usr/bin/env node
/* eslint-disable no-console */
/** USAGE ******
  npm run new:animated -- --slug=dark15 --title="My New Animation"
  npm run new:animated -- --slug=dark16 --title="Loader V2" --day=16 --tags=motion,ui --description="Hover magnet demo"
 */

import fs from 'fs';
import path from 'path';

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {};
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a.startsWith("--")) {
      const [k, v] = a.split("=");
      const key = k.replace(/^--/, "");
      if (typeof v !== "undefined") {
        opts[key] = v;
      } else {
        const next = args[i + 1];
        if (!next || next.startsWith("--")) {
          opts[key] = true;
        } else {
          opts[key] = next;
          i++;
        }
      }
    }
  }
  return opts;
}

function toPascalCase(s) {
  return s
    .replace(/[_-]+/g, " ")
    .replace(/[^\w\s]/g, "")
    .replace(/\s+(.)(\w*)/g, (_, p1, p2) => p1.toUpperCase() + p2.toLowerCase())
    .replace(/^\w/, (c) => c.toUpperCase());
}

function readFileSafe(p) {
  try {
    return fs.readFileSync(p, "utf8");
  } catch {
    return null;
  }
}

function writeFileEnsured(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, "utf8");
}

function getTodayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function computeNextDay(registrySrc) {
  const dayMatches = [...registrySrc.matchAll(/day:\s*(\d+)/g)].map((m) => Number(m[1]));
  if (dayMatches.length === 0) return 1;
  return Math.max(...dayMatches) + 1;
}

function ensureNotExists(p) {
  if (fs.existsSync(p)) {
    console.error(`Path already exists: ${p}`);
    process.exit(1);
  }
}

function main() {
  const repoRoot = process.cwd();
  const opts = parseArgs();

  // const slug = opts.slug;
  // const title = opts.title || toPascalCase(slug || "");
  // const tags = (opts.tags || "motion,background")
  //   .split(",")
  //   .map((s) => s.trim())
  //   .filter(Boolean);
  // const description = opts.description ? String(opts.description) : undefined;
  // const createdAt = opts.createdAt || getTodayISO();
  // Fallback to npm_config_* env vars when argv flags are not forwarded (common on Windows/npm)
  const getFromEnv = (k) => process.env[`npm_config_${k}`];
  opts.slug ??= getFromEnv("slug");
  opts.title ??= getFromEnv("title");
  opts.tags ??= getFromEnv("tags");
  opts.day ??= getFromEnv("day");
  opts.description ??= getFromEnv("description");
  opts.createdAt ??= getFromEnv("createdAt");

  // Normalize derived values after argv/env merge
  const slug = opts.slug;
  const title = opts.title || toPascalCase(slug || "");
  const tags = (opts.tags || "motion,background")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const description = opts.description ? String(opts.description) : undefined;
  const createdAt = opts.createdAt || getTodayISO();

  if (!slug) {
    console.error("Missing required --slug");
    process.exit(1);
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    console.error("Slug should be kebab-case with letters/numbers only, e.g. dark15");
    process.exit(1);
  }
  if (!title) {
    console.error("Missing --title (can be inferred, but ended up empty).");
    process.exit(1);
  }

  const animatedRoot = path.join(repoRoot, "src", "components", "animated");
  const folder = path.join(animatedRoot, slug);
  const entryFile = path.join(folder, "index.tsx");
  const registryPath = path.join(repoRoot, "src", "components", "registry", "animated.ts");

  const registrySrc = readFileSafe(registryPath);
  if (!registrySrc) {
    console.error(`Cannot read registry file at ${registryPath}`);
    process.exit(1);
  }

  if (registrySrc.includes(`slug: "${slug}"`)) {
    console.error(`Registry already contains slug "${slug}". Aborting.`);
    process.exit(1);
  }

  const day = Number.isFinite(Number(opts.day))
    ? Number(opts.day)
    : computeNextDay(registrySrc);

  // 1) Create component index.tsx
  ensureNotExists(folder);
  fs.mkdirSync(folder, { recursive: true });

  const ComponentName = toPascalCase(slug);

  const componentTemplate = `"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function ${ComponentName}() {
  return (
    <ShowcaseContainer>
      <div className={cn("w-full min-h-[240px] flex items-center justify-center bg-zinc-950 text-zinc-200")}>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="px-4 py-2 rounded-md bg-zinc-800/60 border border-zinc-700/60"
        >
          <span>${title}</span>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}
`;

  writeFileEnsured(entryFile, componentTemplate);

  // 2) Update registry (always import ../animated/<slug>/index)
  const boundaryMarker = "export const darkComponentsBySlug";
  const boundaryIdx = registrySrc.indexOf(boundaryMarker);
  if (boundaryIdx === -1) {
    console.error("Could not locate the end of darkRegistry array.");
    process.exit(1);
  }

  const uptoBoundary = registrySrc.slice(0, boundaryIdx);
  const closingArrayIdx = uptoBoundary.lastIndexOf("];");
  if (closingArrayIdx === -1) {
    console.error("Could not locate array closing before darkComponentsBySlug.");
    process.exit(1);
  }

  const importPath = `../animated/${slug}/index`;
  const indent = "  ";
  const tagList = tags.map((t) => `"${t}"`).join(", ");

  const entryObject =
    `${indent}{
${indent}  slug: "${slug}",
${indent}  title: "${title}",
${indent}  day: ${day},
${indent}  tags: [${tagList}],
${indent}  createdAt: "${createdAt}",
${indent}  ${description ? `description: ${JSON.stringify(description)},\n${indent}  ` : ""}load: () => import("${importPath}"),
${indent}},\n`;

  const newRegistry =
    registrySrc.slice(0, closingArrayIdx) +
    entryObject +
    registrySrc.slice(closingArrayIdx);

  const backupPath = registryPath + ".bak";
  fs.writeFileSync(backupPath, registrySrc, "utf8");
  fs.writeFileSync(registryPath, newRegistry, "utf8");

  console.log(`Created ${path.relative(repoRoot, entryFile)}`);
  console.log(`Updated ${path.relative(repoRoot, registryPath)} (backup at ${path.relative(repoRoot, backupPath)})`);
  console.log(`Done. New entry: slug="${slug}", day=${day}.`);
}

main();