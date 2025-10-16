"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion, useSpring, useTransform } from "motion/react";
import { useRef, useState } from "react";

export default function SwipeActions() {
  const [disabled, setDisabled] = useState(false);
  const [xOff, setXOff] = useState(0);
  const [yOff, setYOff] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  // const springX = useSpring(140, {
  //   stiffness: 750,
  //   damping: 45,
  //   bounce: 0,
  // });
  // const springY = useSpring(160, {
  //   stiffness: 750,
  //   damping: 45,
  //   bounce: 0,
  // });
  // const xDiff = useTransform(springX, [0, 140, 286], [-15, 0, 15]); // Adjust range as needed
  // const yDiff = useTransform(springY, [0, 160, 318], [-15, 0, 15]); // Slightly less rotation for glow
  // function pointerMove(e: any) {
  //   // setXOff(e.clientX);
  //   const bounds = containerRef?.current?.getBoundingClientRect();
  //   // console.log("e", e.clientX, e.clientY);
  //   // console.log("bounds-", bounds.left, bounds.top);
  //   // console.log("ref-", bounds);
  //   if (bounds) {
  //     const mouseX = e.clientX - bounds.left;
  //     const mouseY = e.clientY - bounds.top;

  //     springX.set(e.clientX - bounds.left);
  //     springY.set(e.clientY - bounds.top);
  //     setYOff(e.clientY - bounds.top);

  //     setXOff(e.clientX - bounds.left);
  //     setYOff(e.clientY - bounds.top);
  //   }
  // }

  return (
    <ShowcaseContainer>
      <div className="w-full relative h-full flex items-center justify-center border border-cyan-900">
        {yOff}
        <div
          className="w-20 h-[24rem] border rounded-lg border-zinc-900 flex items-center justify-center"
          ref={containerRef}
        >
          <motion.div className="h-16 w-16 bg-cyan-900 rounded-lg"></motion.div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}

// Take ref and build it slowly -- https://examples.motion.dev/react/swipe-actions
