// Multi-step loader -- comps

"use client";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

export default function MultiStepLoader() {
  const loaderSteps = [
    "step 1",
    "step 2",
    "step 3",
    "step 4",
    "step 5",
    "step 6",
  ];
  const [loaderToggle, setLoaderToggle] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Handle step progression
  useEffect(() => {
    if (!loaderToggle) return;

    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loaderSteps.length - 1) {
          return prev + 1;
        } else {
          setIsCompleted(true);
          clearInterval(interval);
          return prev;
        }
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [loaderToggle, loaderSteps.length]);

  // Reset states when loader is toggled
  useEffect(() => {
    if (loaderToggle) {
      setCurrentStep(0);
      setIsCompleted(false);
    }
  }, [loaderToggle]);

  return (
    <div className="relative w-full min-h-screen flex justify-center items-center bg-zinc-950 text-zinc-300">
      <div className="w-[22rem] h-[22rem] bg-zinc-300 text-zinc-800 absolute bottom-[3rem] left-[5rem] leading-20 font-mono text-6xl">
        <span>THE ILLUSION OF THE SYSTEM</span>
      </div>
      <div className="w-[22rem] h-[12rem] bg-radial-[at_50%_75%] from-pink-400 via-purple-600 to-indigo-900 to-90% text-zinc-800 absolute top-[3rem] right-[5rem] leading-20 font-mono text-6xl">
        <span className="block mt-3 text-white">Dare To Ask</span>
      </div>

      <motion.button
        className="px-12 py-2 text-black bg-white hover:bg-zinc-200"
        whileTap={{ scale: 0.96 }}
        onClick={() => setLoaderToggle(true)}
      >
        Multi-step loader
      </motion.button>

      {/* Loader */}
      {loaderToggle && (
        <motion.div
          className="inset-0 absolute z-10 bg-zinc-950/20 backdrop-blur-[36px] flex items-center justify-center w-full h-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            animate={{
              y: -80 * currentStep,
            }}
            transition={{
              type: "spring",
              bounce: 0,
              stiffness: 500,
              damping: 40,
              duration: 0.5,
              ease: "easeInOut",
            }}
            className="flex flex-col gap-[36px] mt-[360px]"
          >
            {loaderSteps.map((loaderText, index) => {
              const isLast = index === loaderSteps.length - 1;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <motion.div
                  key={index}
                  className="flex gap-2 items-center"
                  initial={{ opacity: 0.3, y: 10 }}
                  animate={{
                    opacity: isActive ? 1 : isCompleted ? 0.8 : 0.3,
                    y: 0,
                  }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="relative w-7 h-7 flex items-center justify-center border border-dashed border-zinc-600 bg-zinc-800">
                    {/* Glow effect for active step */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-sm"
                        animate={{
                          boxShadow: [
                            "0 0 0px rgba(59, 130, 246, 0)",
                            "0 0 20px rgba(59, 130, 246, 0.8)",
                            "0 0 0px rgba(59, 130, 246, 0)",
                          ],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}

                    {/* Blip animation for active step */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-blue-500/20 rounded-sm"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                    )}

                    {/* Completed step indicator */}
                    {isCompleted && (
                      <motion.div
                        className="absolute inset-0 bg-green-500/30 rounded-sm"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}

                    {!isLast && (
                      <span className="block absolute top-[30px] h-8 border-r border-dashed border-zinc-200" />
                    )}

                    <motion.span
                      animate={{
                        color: isActive
                          ? "#3b82f6"
                          : isCompleted
                            ? "#10b981"
                            : "#6b7280",
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      {index + 1}
                    </motion.span>
                  </div>

                  <motion.div
                    animate={{
                      color: isActive
                        ? "#ffffff"
                        : isCompleted
                          ? "#10b981"
                          : "#6b7280",
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {loaderText}
                  </motion.div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
