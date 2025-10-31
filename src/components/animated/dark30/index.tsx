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

export default function Dark22() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  const content = useMemo(() => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-violet-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Home</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at
                ultricies nisi. In fermentum, nunc vel viverra aliquet, ante lorem
                consequat lorem
              </div>
              <div className="flex flex-col gap-2">
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 256 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 192 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 85 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 264 }}
                />
              </div>
            </div>
          </>
        );
      case 1:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-cyan-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">DMs</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at
                ultricies nisi. In fermentum, nunc vel viverra aliquet, ante lorem
                consequat lorem
              </div>

              <div className="flex flex-col gap-2">
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 256 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 192 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 85 }}
                />
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-lime-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Projects</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at
                ultricies nisi. In fermentum, nunc vel viverra aliquet, ante lorem
                consequat lorem
              </div>

              <div className="flex flex-col gap-2">
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 256 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 85 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 264 }}
                />
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-rose-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Contact</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at
                ultricies nisi. In fermentum, nunc vel viverra aliquet, ante lorem
                consequat lorem
              </div>

              <div className="flex flex-col gap-2">
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 256 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 85 }}
                />
                <div
                  className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse"
                  style={{ width: 264 }}
                />
              </div>
            </div>
          </>
        );
    }
  }, [currentStep]);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">
        <div style={{ overflow: "hidden !important", position: "relative" }}>
          <div className="min-h-[19rem] w-[20rem] rounded-xl border border-zinc-800 p-4 !overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={direction}>
              <motion.div
                className="overflow-hidden"
                key={currentStep}
                variants={variants}
                initial="initial"
                animate="active"
                exit="exit"
                custom={direction}
                transition={{ type: "spring", bounce: 0 }}
              >
                {content}
              </motion.div>
            </AnimatePresence>
            {/* {content} */}
          </div>
          {/* {direction} */}
        </div>

        <div className="flex gap-3 border border-zinc-800 rounded-xl cursor-pointer">
          <div className="pl-1 pt-1 pb-1">
            <button
              className="relative p-2 w-full flex items-center justify-center text-base rounded-lg text-white cursor-pointer"
              onClick={() =>
                setCurrentStep((prev) => {
                  if (prev > 0) {
                    setDirection(-1);
                  } else {
                    setDirection(1);
                  }
                  return 0;
                })
              }
            >
              <span className="z-1">Home</span>
              {currentStep === 0 && (
                <motion.span
                  layoutId="activeTab"
                  transition={{
                    type: "spring",
                    bounce: 0.2,
                  }}
                  className="absolute w-full h-full bg-zinc-800 rounded-lg"
                ></motion.span>
              )}
            </button>
          </div>
          <div className="p-1">
            <button
              className="relative p-2 w-full flex items-center justify-center text-base rounded-lg text-white cursor-pointer"
              onClick={() =>
                setCurrentStep((prev) => {
                  if (prev < 1) {
                    setDirection(1);
                  } else {
                    setDirection(-1);
                  }
                  return 1;
                })
              }
            >
              <span className="z-1">DMs</span>
              {currentStep === 1 && (
                <motion.span
                  layoutId="activeTab"
                  transition={{
                    type: "spring",
                    bounce: 0.2,
                  }}
                  className="absolute w-full h-full bg-zinc-800 rounded-lg"
                ></motion.span>
              )}
            </button>
          </div>
          <div className="p-1">
            <button
              className="relative p-2 w-full flex items-center justify-center text-base rounded-lg text-white cursor-pointer"
              onClick={() =>
                setCurrentStep((prev) => {
                  if (prev < 2) {
                    setDirection(1);
                  } else {
                    setDirection(-1);
                  }
                  return 2;
                })
              }
            >
              <span className="z-1">Projects</span>
              {currentStep === 2 && (
                <motion.span
                  layoutId="activeTab"
                  transition={{
                    type: "spring",
                    bounce: 0.2,
                  }}
                  className="absolute w-full h-full bg-zinc-800 rounded-lg"
                ></motion.span>
              )}
            </button>
          </div>
          <div className="pr-1 pt-1 pb-1">
            <button
              className="relative p-2 w-full flex items-center justify-center text-base rounded-lg text-white cursor-pointer"
              onClick={() =>
                setCurrentStep((prev) => {
                  if (prev < 3) {
                    setDirection(1);
                  } else {
                    setDirection(-1);
                  }
                  return 3;
                })
              }
            >
              <span className="z-1">Contact</span>
              {currentStep === 3 && (
                <motion.span
                  layoutId="activeTab"
                  transition={{
                    type: "spring",
                    bounce: 0.2,
                  }}
                  className="absolute w-full h-full bg-zinc-800 rounded-lg"
                ></motion.span>
              )}
            </button>
          </div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
