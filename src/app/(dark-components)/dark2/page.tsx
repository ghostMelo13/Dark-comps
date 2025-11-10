// Cursor aware Card -- comps

"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useState, useEffect, useRef } from "react";

export default function CursorAwareCard() {
  const [disabled, setDisabled] = useState(false);
  const [xOff, setXOff] = useState(0);
  const [yOff, setYOff] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const springX = useSpring(0, {
    stiffness: 750,
    damping: 45,
    bounce: 0,
  });
  const springY = useSpring(0, {
    stiffness: 750,
    damping: 45,
    bounce: 0,
  });
  const xDiff = useTransform(springX, [0, 140, 286], [-15, 0, 15]); // Adjust range as needed
  const yDiff = useTransform(springY, [0, 160, 318], [-15, 0, 15]); // Slightly less rotation for glow
  function pointerMove(e: any) {
    // setXOff(e.clientX);
    // const bounds = containerRef?.current?.getBoundingClientRect();
    // console.log("e", e.clientX, e.clientY);
    // console.log("bounds-", bounds.left, bounds.top);
    // console.log("ref-", bounds);
    springX.set(20);
    springY.set(-20);
  }
  function resetOffsets() {
    //   xDiff.set(0);
    //   yDiff.set(0);
    springX.set(0);
    springY.set(0);
  }

  return (
    <ShowcaseContainer>
      <AnimatePresence>
        <div
          className="relative"
          ref={containerRef}
          onPointerMove={pointerMove}
          onMouseLeave={resetOffsets}
        >
          <motion.div
            style={{
              x: springX,
              y: springY,
            }}
            className="z-1 relative  flex flex-col items-center justify-end p-4 border border-dashed border-[#2F2F30] bg-[#0D0D0D] min-h-[20rem] min-w-[18rem] max-w-[18rem]"
          >
            <div className="absolute -top-[1px] -left-[1px] w-[10px] h-[10px] border-t border-l border-zinc-500 z-10" />
            <div className="absolute -top-[1px] -right-[1px] w-[10px] h-[10px] border-t border-r border-zinc-500 z-10" />
            <div className="absolute -bottom-[1px] -right-[1px] w-[10px] h-[10px] border-b border-r border-zinc-500 z-10" />
            <div className="absolute -bottom-[1px] -left-[1px] w-[10px] h-[10px] border-b border-l border-zinc-500 z-10" />
            <AnimatePresence mode="popLayout">
              <motion.div className="relative cursor-default flex flex-col gap-1 w-full place-content-end">
                {/* The text content */}
                <div className="text-lg text-zinc-200 font-medium">
                  Just do it for 1 hour
                </div>
                <div className="text-xs font-normal text-zinc-400 flex-wrap">
                  It has the power to transform your entire reality. Every dream achieved
                  started with a single decision to act. Stop waiting for perfect moment.
                  Your future self is counting on the actions you take today. Execute
                  relentlessly. The world belongs to the doers, not the dreamers.
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
          <div className="z-0 absolute top-0 bg-pattern-lines min-w-[18rem] max-w-[18rem [--pattern-fg:theme(colors.zinc.900)] h-80 border border-dashed border-[#2C2C2C]"></div>
        </div>
      </AnimatePresence>
    </ShowcaseContainer>
  );
}
