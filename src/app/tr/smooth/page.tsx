"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, useAnimate } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import "../tr.css";

export default function StatusChips() {
  const [value, setValue] = useState<number>(30);

  return (
    <ShowcaseContainer>
      <div className="w-full relative h-full  flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <input
            type="range"
            className="w-[240px] rounded-lg"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
          <div className="text-sm opacity-70">Value: {value}</div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
