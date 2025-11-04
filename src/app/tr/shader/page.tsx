"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { filter } from "motion/react-client";
import { useMemo, useState } from "react";

const variants = {
  initial: (direction: any) => {
    return { x: `${110 * direction}%`, opacity: 0, filter: "blur(4px)" };
  },
  active: { x: "0%", opacity: 1, filter: "blur(0px)" },
  exit: (direction: any) => {
    return { x: `${-110 * direction}%`, opacity: 0, filter: "blur(4px)" };
  },
};

const skeleton = {};

export default function Dark36() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);



  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">
        Linear
      </div>
    </ShowcaseContainer>
  );
}
