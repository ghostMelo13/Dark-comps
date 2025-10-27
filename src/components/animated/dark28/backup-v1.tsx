"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function Dark28() {
  const label = "Start Deploying"
  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col items-center justify-center relative">
        <div
          className="px-4 py-2 rounded-md [transform-style:preserve-3d]"
          style={{
            perspective: "1000px"
          }}
        >
          <motion.div
            className="[transform-style:preserve-3d] flex relative"
          >
            {label.split("").map((char: string, idx: number) => (
              <motion.span
                initial={{
                  opacity: 1,
                }}
                animate={{
                  rotateX: 90,
                  rotateZ: 10,
                  filter: 'blur(3px)'
                }}
                transition={{
                  ease: 'easeIn',
                  delay: (idx * 0.09)
                }}
                key={idx}
                className="text-3xl text-zinc-200"
              >
                {char}
              </motion.span>
            ))}
            {/* <div className="absolute flex">
              {label.split("").map((char: string, idx: number) => (
                <motion.span
                  initial={{
                    opacity: 0,
                    rotateX: -90,
                    rotateZ: -10,
                    filter: 'blur(3px)'
                  }}
                  animate={{
                    rotateX: 0,
                    rotateZ: 0,
                    filter: 'blur(0px)',
                    opacity: 1
                  }}
                  transition={{
                    ease: 'easeIn',
                    delay: (idx * 0.130)
                  }}
                  key={idx}
                  className="text-3xl text-amber-300"
                >
                  {char}
                </motion.span>
              ))}
            </div> */}
          </motion.div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
