// Base CTA Button -- comps

"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useState, useEffect } from "react";

export default function MultiStepLoader() {
  const [disabled, setDisabled] = useState(false);
  const buttonVariants = {
    hover: { transform: "rotate(90deg)", x: 0, filter: "blur(0px)" },
  };
  const opacity = useMotionValue(0);
  const springX = useSpring(0, {
    stiffness: 350,
    damping: 35,
    bounce: 0,
  });
  const blurMv = useSpring(6, {
    stiffness: 350,
    damping: 35,
    bounce: 0,
  });
  const filter = useMotionTemplate`blur(${blurMv}px)`;

  function handleMouseLeave() {
    // console.log("ee-", e);
    blurMv.set(6);
    springX.set(190);
    setDisabled(true);
    // then reset back to the start
    setTimeout(() => {
      springX.set(-60);
      opacity.set(0);
      setDisabled(false);
    }, 600);
  }

  function handleMouseEnter() {
    // console.log("ee-", e);
    opacity.set(1);
    blurMv.set(0);
    springX.set(0);
  }

  function handleCtaClick() {
    springX.set(150);
  }

  return (
    <ShowcaseContainer>
      <AnimatePresence>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={handleCtaClick}
          disabled={disabled}
          className={cn(
            "relative flex items-center gap-2 bg-neutral-200 text-neutral-900 px-12 py-2 overflow-hidden cursor-pointer",
            disabled && "opacity-85"
          )}
        >
          <motion.div
            transition={{ duration: 0.6, ease: "easeOut" }}
            initial={{ x: -60, filter: "blur(6px)" }}
            exit={{ x: 190, filter: "blur(6px)", opacity: 0 }}
            style={{
              x: springX,
              filter: filter,
              opacity,
            }}
            whileTap={{ scale: 0.7 }}
            variants={buttonVariants}
            className="absolute left-3"
          >
            <TriangleSVG />
          </motion.div>
          <span className="block font-medium">Start Shipping</span>
        </motion.button>
      </AnimatePresence>
    </ShowcaseContainer>
  );
}

const TriangleSVG = () => (
  <svg
    width="26"
    height="23"
    viewBox="0 0 26 23"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M13 0L25.9904 22.5H0.00961876L13 0Z" fill="#161616" />
  </svg>
);
