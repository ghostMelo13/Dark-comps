// Base CTA Button -- comps

"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { useState, useEffect } from "react";

export default function MultiStepLoader() {
  const buttonVariants = {
    'hover': { transform: 'rotate(90deg)', x: 0, filter: 'blur(0px)' },
  }
  const activeHover = useMotionValue(0);
  const springX = useSpring(0, { stiffness: 350, damping: 35, bounce: 0 });
  const blurMv = useSpring(6, { stiffness: 350, damping: 35, bounce: 0 });
  const filter = useMotionTemplate`blur(${blurMv}px)`;

  function handleMouseLeave(e: unknown) {
    // console.log("ee-", e);
    blurMv.set(6);
    springX.set(-60);
  }

  function handleMouseEnter(e: unknown) {
    // console.log("ee-", e);
    blurMv.set(0)
    springX.set(0);
  }

  return (
    <ShowcaseContainer>
      <button onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} className="relative flex items-center gap-2 bg-neutral-200 text-neutral-900 px-12 py-2 overflow-hidden">
        <motion.div
          transition={{ duration: 0.6, ease: 'easeOut' }}
          initial={{ x: -60, filter: 'blur(6px)' }}
          style={{
            x: springX,
            filter: filter
          }}
          // animate={{ transform: activeHover.get() === 1 ? 'rotate(90deg)' : 'rotate(0deg)', x: activeHover.get() === 1 ? 0 : -60, filter: activeHover.get() === 1 ? 'blur(0px)' : 'blur(6px)' }}
          variants={buttonVariants}
          className="w-6 h-6 rounded-sm bg-neutral-800 absolute left-3"
        />
        <span className="block">Start Shipping</span>
      </button>
    </ShowcaseContainer>
  );
}
