"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function Dark25() {
  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex items-center justify-center bg-zinc-200">
        <motion.div className="pt-16 p-12 relative rounded-t-[20px] rounded-b-[40px] flex whitespace-nowrap">
          <div className="overlay bg-black/3 absolute inset-0 w-full h-full"></div>
          <div className="relative">
            <div className="">
              <div className="text-body text-gray-900 text-center transition-all absolute left-0 top-0 w-full">
                <span className="tabular-nums">0</span>% · Investigating the problem
              </div>
            </div>

            <div className="opacity-0 text-body text-[#09381A] transition-all text-center absolute left-0 top-0 w-full translate-y-16 blur-[4px]">
              Investigation Complete
            </div>
          </div>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}

// https://antimetal.com/   -- For ref
