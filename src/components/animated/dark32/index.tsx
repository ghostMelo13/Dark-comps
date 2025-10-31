"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useState } from "react";

export default function Dark32() {
  const [expanded, setExpand] = useState(false);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">

        <div className="relative flex flex-col w-[15rem] min-h-[13rem]" onClick={() => setExpand(prev => !prev)}>
          <div className="absolute top-0 z-10 w-full h-[3.5rem] rounded-lg bg-white" />
          <div className="absolute top-0 z-[8] -translate-y-2 w-full h-[3.5rem] rounded-lg scale-90 bg-white/50" />
          <div className="absolute top-0 z-[6] -translate-y-4 w-full h-[3.5rem] rounded-lg scale-[0.8] bg-white/20" />
        </div>
      </div>
    </ShowcaseContainer>
  );
}
