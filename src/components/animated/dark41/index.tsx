"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function Dark41() {
  return (
    <ShowcaseContainer>
      <div className={cn("w-full min-h-[240px] flex items-center justify-center bg-zinc-950 text-zinc-200")}>
        <motion.div
          className="px-4 py-2 rounded-md bg-zinc-800/60 border border-zinc-700/60"
        >
          <span>Claude Logo</span>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}
