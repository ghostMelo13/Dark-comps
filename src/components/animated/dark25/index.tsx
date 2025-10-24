"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

const msgStore = [
  "Pulling metrics...",
  "Significant latency increase:",
  "Slowest traces bottleneck on ",
  "Validating application errors...",
  "Spike in ",
  "Inspecting code and deployments...",
  "No caching: ",
  "Deploy", //  ext- at 12:04 directly precedes service degradation
  "We found what is causing the problem.",
];
// sub-text disp - index: 1, 2, 4, 6, 7
const wStore = [264, 417, 447, 285, 293, 325, 332, 475, 326];

export default function Dark25() {
  const dyWidth = useMotionValue(0);
  const widthSpr = useSpring(dyWidth, { stiffness: 250, damping: 35, bounce: 0 });
  const infoRef = useRef(null);
  const [activeMsg, setActivemsg] = useState("Pulling metrics...");
  const [idxCount, setIdxCount] = useState(0);

  const subText = useMemo(() => {
    switch (idxCount) {
      case 1:
        return "800% rise post deploy.";
      case 2:
        return "Get /api/user/:id/timezone";
      case 4:
        return "TypeError: cannot read...";
      case 6:
        return "Each error loads DB query";
      case 7:
        return "v2.6.1";
      default:
        return null;
    }
  }, [idxCount]);

  useEffect(() => {
    let count = 0;
    const maxIterations = 9; // Change to 5 if you want exactly 5 iterations

    const interval = setInterval(() => {
      if (count >= maxIterations) {
        clearInterval(interval);
        return;
      }

      // Generate random width between 200-640
      // const randomWidth = Math.floor(Math.random() * (640 - 200 + 1)) + 200;
      setActivemsg(msgStore[count]);
      dyWidth.set(wStore[count]);
      setIdxCount(count);

      count++;
    }, 1800); // 2.5 seconds

    // Cleanup function to clear interval on unmount
    return () => clearInterval(interval);
  }, [dyWidth]);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex items-center justify-center bg-zinc-200">
        <motion.div className="pt-4 p-3 relative rounded-t-[20px] rounded-b-[40px] flex flex-col overflow-hidden">
          {/* Overlay - 1  */}
          <div className="overlay bg-black/3 absolute inset-0 w-full h-full"></div>
          {/* Overlay - 2 - Show on completion */}
          <div
            className="absolute inset-0 w-full h-full transition-all opacity-0"
            style={{
              background:
                "radial-gradient(171.37% 54.35% at 50.13% 50%, rgba(4, 143, 66, 0.06) 0%, rgba(4, 143, 66, 0.00) 100%), #DBE4DF",
            }}
          ></div>
          <div className="h-6 mb-4">
            <div className="relative">
              <div className="text-body text-[15px] leading-[24px] tracking-[0] text-gray-900 text-center transition-all">
                <span className="tabular-nums">0</span>% · Investigating the problem
              </div>

              <div className="opacity-0 text-body text-[15px] leading-[24px] tracking-[0] text-[#09381A] transition-all text-center absolute left-0 top-0 w-full translate-y-16 blur-[4px]">
                Investigation Complete
              </div>
            </div>
          </div>
          {/* capsule */}
          <div className="relative rounded-full bg-black/12 h-[56px] w-full">
            {/* overlay */}
            <div className="overlay absolute inset-0 w-full h-full transition-all bg-[#048F42]/12 opacity-0"></div>

            <div
              className="overlay absolute inset-0 w-full h-full rounded-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(255, 255, 255, 0.00) 0%, rgba(255, 255, 255, 0.64) 100%), rgba(255, 255, 255, 0.32)",
              }}
            ></div>
            {/* chip shadow - Inset & outside */}
            <div
              className="overlay absolute inset-0 w-full h-full rounded-full"
              style={{
                boxShadow:
                  "0px -8px 16px 0px rgba(255, 255, 255, 0.48) inset, 0px 2px 8px -4px rgba(0, 0, 0, 0.06), 0px 0.5px 0.5px 0px rgba(0, 0, 0, 0.06), 0px 4px 8px 0px rgba(0, 0, 0, 0.03), 0px 32px 32px -12px rgba(0, 0, 0, 0.03), 0px 12px 16px 0px rgba(0, 0, 0, 0.06)",
              }}
            ></div>
            <div className="relative pl-4 flex items-center gap-3 whitespace-nowrap overflow-clip border border-green-700 h-full">
              <Spinner />
              <motion.div
                className="overflow-hidden h-full flex items-center gap-3"
                ref={infoRef}
                style={{
                  width: widthSpr,
                }}
              >
                <motion.div className="text-[#070707A3] text-[15px] leading-[24px] tracking-[0] flex gap-2">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={activeMsg}
                      initial={
                        idxCount === 0 ? false : { opacity: 0, filter: "blur(0px)" }
                      }
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, filter: "blur(4px)" }}
                    >
                      {activeMsg}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
                {/* {(idxCount === 1 ||
                  idxCount === 2 ||
                  idxCount === 4 ||
                  idxCount === 5 ||
                  idxCount === 6 ||
                  idxCount === 7) && ( */}
                <motion.div
                  className="py-1 px-[10px] text-[#6B5435] rounded-full relative h-fit"
                  style={{
                    background:
                      "rgba(254, 161, 1, 0.06); box-shadow: rgba(107, 84, 53, 0.06) 0px 3px 6px 0px, rgba(107, 84, 53, 0.06) 0px 1.5px 3px 0px, rgba(107, 84, 53, 0.06) 0px 0.75px 0.75px 0px, rgba(107, 84, 53, 0.06) 0px 0.25px 0.25px 0px, rgba(255, 242, 148, 0.16) 0px -1px 2px 0px inset, rgba(255, 242, 148, 0.16) 0px -0.5px 0.5px 0px inset, rgba(254, 161, 1, 0.12) 0px -8px 16px 0px inset",
                    opacity:
                      idxCount === 1 ||
                      idxCount === 2 ||
                      idxCount === 4 ||
                      idxCount === 6 ||
                      idxCount === 7
                        ? 1
                        : 0,
                  }}
                >
                  <div
                    className="absolute inset-3 rounded-full"
                    style={{
                      background:
                        "linear-gradient(rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 100%);",
                    }}
                  ></div>
                  <span className="relative">{subText}</span>
                </motion.div>
                {/* )} */}
                {idxCount === 7 && (
                  <div className="text-[#070707A3] text-[15px] leading-[24px] tracking-[0] ">
                    at 12:04 directly precedes service degradation
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}

const Spinner = () => (
  <div className="size-6 relative  rounded-full overflow-hidden p-[1px] flex items-center justify-center">
    <div className="absolute w-full h-full inset-0 bg-zinc-300 [background-image:conic-gradient(at_center,transparent,var(--conic-gradient-bg-dark)_30%,transparent_45%)] animate-spin duration-[2s] ease-linear" />
    <div className="w-[21px] h-[21px] relative left-[0.5px] bg-[#e6e6e7] rounded-full z-10" />
  </div>
);

// https://antimetal.com/   -- For ref
