"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { filter } from "motion/react-client";
import { useMemo, useState } from "react";

// const variants = {
//   initial: (direction: any) => {
//     return { x: `${110 * direction}%`, opacity: 0, filter: "blur(4px)" };
//   },
//   active: { x: "0%", opacity: 1, filter: "blur(0px)" },
//   exit: (direction: any) => {
//     return { x: `${-110 * direction}%`, opacity: 0, filter: "blur(4px)" };
//   },
// };


export default function Dark22() {
  // const [currentStep, setCurrentStep] = useState(0);
  // const [direction, setDirection] = useState(1);
  const [expandIndex, setExpandIndex] = useState<number | null>(null);

  const acData = useMemo(() => {
    return [
      { label: "What is a CSS-driven accodrion", data: "This is random dummy data, do not judge it" },
      { label: "How does it work?", data: "This is random dummy data, do not judge it" },
      { label: "Why use this approach?", data: "This is random dummy data, do not judge it" },
      { label: "What about accessibility?", data: "This is random dummy data, do not judge it" },
    ]
  }, [])

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">

        <div className="flex flex-col rounded-3xl">
          {acData.map((obj: any, i: number) => {

            return (
              <motion.div key={i}
                layout
                className={cn(
                  "py-3 px-5 bg-zinc-900/90 text-zinc-200 border-x border-zinc-800",
                  i === 0 && "rounded-t-2xl border-t",
                  i !== acData.length - 1 && "border-b border-zinc-800",
                  i === acData.length - 1 && "rounded-b-2xl",
                  i === (expandIndex && expandIndex - 1) && "rounded-b-2xl",
                  i === (expandIndex && expandIndex + 1) && "rounded-t-2xl",
                  i === expandIndex && "rounded-2xl my-3",

                )}
                onClick={() => setExpandIndex((prev) => {
                  if (prev === expandIndex) return null;
                  return i;
                })}
              >
                {obj.label}
              </motion.div>
            )
          })}

        </div>

      </div>
    </ShowcaseContainer>
  );
}
