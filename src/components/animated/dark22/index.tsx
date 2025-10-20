"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useState } from "react";

export default function DarkUI_CTAbutton() {
  const [isHovered, setIsHovered] = useState(false);
  const hover = useMotionValue(0);

  const topY = useTransform(hover, [0, 1], [-30, -20]);

  const bottomY = useTransform(hover, [0, 1], [30, 20]);

  const bottomOff = useSpring(bottomY, {
    stiffness: 300,
    damping: 20,
    bounce: 0,
  });
  const topOff = useSpring(topY, {
    stiffness: 300,
    damping: 20,
    bounce: 0,
  });

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center bg-zinc-900">
        <motion.button
          whileTap={{ scale: 0.94 }}
          className="relative overflow-hidden bg-[#0D0D0D] px-8 py-3 rounded-[6px] flex items-center justify-center transition-shadow duration-200 ease-out hover:shadow-[0px_0px_22px_2px_rgba(255,_255,_255,_0.5)]"
          onMouseEnter={() => hover.set(1)}
          onMouseLeave={() => hover.set(0)}
        >
          <span className="z-20 relative pointer-events-none">Get Started</span>
          <motion.span
            style={{ y: topOff }}
            className="absolute top-0 mx-auto h-8 rounded-full w-18 bg-zinc-300/50 blur-sm"
          />
          <motion.span
            style={{ y: bottomOff }}
            className="absolute bottom-0 mx-auto h-8 rounded-full w-18 bg-zinc-300/50 blur-sm"
          />
        </motion.button>
      </div>
    </ShowcaseContainer>
  );
}
