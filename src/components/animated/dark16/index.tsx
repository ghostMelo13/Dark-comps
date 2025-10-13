"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function Dark16() {
  return (
    <ShowcaseContainer>
      <div className={cn("w-full min-h-[240px] flex items-center justify-center bg-zinc-950 text-zinc-200")}>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="px-4 py-2 rounded-md bg-zinc-800/60 border border-zinc-700/60"
        >
          <span>Day17</span>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}
