"use client";

import { darkRegistry } from "@/components/registry/animated";
import type { AnimatedComponentMeta, RegistryEntry } from "@/components/registry/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useMemo, useState } from "react";
import appRoutes from "@/lib/routes.json";

function monthKey(createdAt?: string): string {
  if (!createdAt) return "";
  return createdAt.slice(0, 7);
}

function monthLabel(key: string): string {
  const [year, month] = key.split("-");
  return new Date(Number(year), Number(month) - 1, 1).toLocaleString("default", {
    month: "short",
    year: "numeric",
  });
}

export default function Home() {
  const allEntries = useMemo(
    () => [...darkRegistry].sort((a, b) => a.day - b.day),
    []
  );
  const components = useMemo(
    () => allEntries.filter((e): e is AnimatedComponentMeta => e.type !== "separator"),
    [allEntries]
  );

  const [tagsBySlug, setTagsBySlug] = useState<Record<string, string[]>>(() =>
    Object.fromEntries(components.map((comp) => [comp.slug, comp.tags ?? []]))
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState("");
  const [search, setSearch] = useState("");
  const [activeMonth, setActiveMonth] = useState<string | null>(null);

  const activeComponent = activeSlug
    ? components.find((comp) => comp.slug === activeSlug)
    : null;

  const months = useMemo(() => {
    const seen = new Set<string>();
    const result: { key: string; label: string }[] = [];
    components.forEach((comp) => {
      const key = monthKey(comp.createdAt);
      if (key && !seen.has(key)) {
        seen.add(key);
        result.push({ key, label: monthLabel(key) });
      }
    });
    return result;
  }, [components]);

  const filteredEntries = useMemo((): RegistryEntry[] => {
    const isFiltered = search.trim() !== "" || activeMonth !== null;
    if (!isFiltered) return allEntries;
    return components.filter((comp) => {
      const matchesSearch =
        !search.trim() ||
        comp.title.toLowerCase().includes(search.trim().toLowerCase());
      const matchesMonth =
        !activeMonth || monthKey(comp.createdAt) === activeMonth;
      return matchesSearch && matchesMonth;
    });
  }, [allEntries, components, search, activeMonth]);

  const openDialog = (slug: string) => {
    setActiveSlug(slug);
    setTagInput("");
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setActiveSlug(null);
    setTagInput("");
  };

  const addTag = () => {
    if (!activeSlug) return;
    const nextTag = tagInput.trim().toLowerCase();
    if (!nextTag) return;
    setTagsBySlug((prev) => {
      const current = prev[activeSlug] ?? [];
      if (current.includes(nextTag)) return prev;
      return { ...prev, [activeSlug]: [...current, nextTag] };
    });
    setTagInput("");
  };

  return (
    <main className="flex flex-col justify-start items-center bg-zinc-950 text-zinc-300 min-h-screen">
      <div className="font-mono font-normal mt-14">Dark UI Components</div>

      {/* Filter bar */}
      <div className="mt-8 w-full max-w-7xl flex flex-col gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search components..."
          className="w-full border border-zinc-800 bg-transparent px-4 py-2.5 text-sm text-zinc-300 outline-none placeholder-zinc-600 focus:border-zinc-600 font-mono transition-colors"
        />
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveMonth(null)}
            className={cn(
              "text-[11px] uppercase tracking-widest px-3 py-1 border font-mono transition-colors",
              activeMonth === null
                ? "border-zinc-500 text-zinc-300"
                : "border-zinc-800 text-zinc-600 hover:text-zinc-400 hover:border-zinc-600"
            )}
          >
            All
          </button>
          {months.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveMonth(activeMonth === key ? null : key)}
              className={cn(
                "text-[11px] uppercase tracking-widest px-3 py-1 border font-mono transition-colors",
                activeMonth === key
                  ? "border-zinc-500 text-zinc-300"
                  : "border-zinc-800 text-zinc-600 hover:text-zinc-400 hover:border-zinc-600"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Component grid */}
      <div className="comps-contain mt-6 w-full max-w-7xl grid grid-cols-4 gap-3 pb-12">
        {filteredEntries.length === 0 && (
          <div className="col-span-4 py-16 text-center text-xs uppercase tracking-widest text-zinc-700 font-mono">
            No components found
          </div>
        )}
        {filteredEntries.map((entry) => {
          if (entry.type === "separator") {
            return (
              <div
                key={`sep-${entry.day}`}
                className="col-span-4 flex items-center gap-4 pt-6 pb-1"
              >
                <span className="text-[11px] uppercase tracking-widest text-zinc-600 font-mono whitespace-nowrap">
                  {entry.title}
                </span>
                <div className="flex-1 border-t border-dashed border-zinc-800" />
              </div>
            );
          }

          return (
            <Link key={entry.slug} href={`/dark-anim/${entry.slug}`}>
              <li className="list-none group relative p-6 border border-dashed border-zinc-700 hover:bg-zinc-900">
                <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-t border-zinc-300 absolute -top-[1px] -left-[1px]" />
                <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-t border-zinc-300 absolute -top-[1px] -right-[1px]" />
                <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-b border-zinc-300 absolute -bottom-[1px] -left-[1px]" />
                <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-b border-zinc-300 absolute -bottom-[1px] -right-[1px]" />
                <span className="group-hover:text-zinc-500">{entry.title}</span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(tagsBySlug[entry.slug] ?? []).map((tag) => (
                    <span
                      key={`${entry.slug}-${tag}`}
                      className={cn(
                        "text-[11px] uppercase tracking-wide px-2 py-1 border text-zinc-400",
                        tag === "added" ? "border-green-800" : "border-zinc-700"
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    openDialog(entry.slug);
                  }}
                  className="mt-4 text-xs uppercase tracking-widest text-zinc-500 hover:text-zinc-200"
                >
                  Add tag
                </button>
              </li>
            </Link>
          );
        })}
      </div>

      <div className="font-mono font-normal mt-10">Other Pages</div>
      <div className="mt-6 w-full max-w-7xl grid grid-cols-2 md:grid-cols-4 gap-3 pb-24">
        {appRoutes.map((route, index) => (
          <Link key={index} href={route.path}>
            <div className="group flex flex-col justify-between relative p-6 border border-dashed border-zinc-700 hover:bg-zinc-900 h-full transition-colors">
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-t border-zinc-300 absolute -top-[1px] -left-[1px] transition-opacity" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-t border-zinc-300 absolute -top-[1px] -right-[1px] transition-opacity" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-b border-zinc-300 absolute -bottom-[1px] -left-[1px] transition-opacity" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-b border-zinc-300 absolute -bottom-[1px] -right-[1px] transition-opacity" />
              <span className="text-zinc-300 group-hover:text-zinc-100 font-medium transition-colors">
                {route.name}
              </span>
              <div className="mt-3 text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">
                {route.path}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {dialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-6">
          <div className="w-full max-w-md border border-zinc-700 bg-zinc-950 p-6">
            <div className="flex items-center justify-between">
              <div className="text-sm uppercase tracking-widest text-zinc-400">
                Add tag
              </div>
              <button
                type="button"
                onClick={closeDialog}
                className="text-xs uppercase tracking-widest text-zinc-500 hover:text-zinc-200"
              >
                Close
              </button>
            </div>
            <div className="mt-4 text-sm text-zinc-300">
              {activeComponent?.title ?? "Component"}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                value={tagInput}
                onChange={(event) => setTagInput(event.target.value)}
                placeholder="e.g. layout"
                className="flex-1 border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 outline-none"
              />
              <button
                type="button"
                onClick={addTag}
                className="border border-zinc-700 px-4 py-2 text-xs uppercase tracking-widest text-zinc-300 hover:border-zinc-400"
              >
                Add
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(activeSlug ? tagsBySlug[activeSlug] : [])?.map((tag) => (
                <span
                  key={`dialog-${tag}`}
                  className={cn(
                    "text-[11px] uppercase tracking-wide px-2 py-1 border text-zinc-400",
                    tag === "added" ? "border-green-400" : "border-zinc-700"
                  )}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
