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
const wStore = [264, 407, 444, 275, 278, 315, 317, 465, 316];

export default function Dark25() {
  const dyWidth = useMotionValue(wStore[0]);
  const widthSpr = useSpring(dyWidth, { stiffness: 250, damping: 35, bounce: 0 });
  const infoRef = useRef(null);
  const [activeMsg, setActivemsg] = useState(msgStore[0]);
  const [idxCount, setIdxCount] = useState(0);
  const [completion, setCompletion] = useState(false);
  const [percentage, setPercentage] = useState(0);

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
        setCompletion(true);
        setPercentage(100);
        clearInterval(interval);
        return;
      }

      // Calculate percentage based on count
      const newPercentage = Math.round((count / maxIterations) * 100);
      setPercentage(newPercentage);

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
            className="absolute top-0 left-0 w-full h-full transition-all"
            style={{
              background:
                "radial-gradient(171.37% 54.35% at 50.13% 50%, rgba(4, 143, 66, 0.06) 0%, rgba(4, 143, 66, 0.00) 100%), #DBE4DF",
              opacity: completion ? "1" : "0",
            }}
          ></div>
          <div className="h-6 mb-4">
            <div className="relative">
              <motion.div
                animate={{
                  filter: completion ? "blur(4px)" : "blur(0px)",
                  y: completion ? -16 : 0,
                  opacity: completion ? 0 : 1,
                }}
                className="text-body text-[15px] leading-[24px] tracking-[0] text-gray-900 text-center transition-all"
              >
                <span className="tabular-nums">{percentage}</span>% · Investigating the
                problem
              </motion.div>

              <motion.div
                style={{
                  opacity: completion ? "1" : "0",
                }}
                animate={{
                  filter: completion ? "blur(0px)" : "blur(4px)",
                  y: completion ? 0 : 16,
                }}
                className="text-body text-[15px] leading-[24px] tracking-[0] text-[#09381A] transition-all text-center absolute left-0 top-0 w-full"
              >
                Investigation Complete
              </motion.div>
            </div>
          </div>
          {/* capsule */}
          <div className="relative rounded-full bg-black/12 h-[56px] w-full">
            {/* overlay */}
            <div
              style={{ opacity: completion ? "1" : "0" }}
              className="overlay absolute inset-0 w-full h-full transition-all bg-[#048F42]/12 rounded-full"
            ></div>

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
            <div className="relative pl-4 flex items-center gap-3 whitespace-nowrap overflow-clip h-full">
              {completion ? <TickSVG /> : <Spinner />}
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
                      initial={{ opacity: 0, filter: "blur(0px)" }}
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

const TickSVG = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[22px] h-[22px]"
  >
    <circle cx="18" cy="18" r="18" fill="#3DB974" />
    <circle cx="18" cy="18" r="18" fill="url(#paint0_radial_151_8)" fillOpacity="0.2" />
    <g clipPath="url(#clip0_151_8)">
      <g filter="url(#filter0_d_151_8)">
        <path
          d="M11 17.5L15.8125 22.3125L25.4375 12"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          shapeRendering="crispEdges"
        />
      </g>
    </g>
    <defs>
      <filter
        id="filter0_d_151_8"
        x="6.3"
        y="7.3"
        width="23.8375"
        height="19.7125"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset />
        <feGaussianBlur stdDeviation="1.6" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_151_8"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_151_8"
          result="shape"
        />
      </filter>
      <radialGradient
        id="paint0_radial_151_8"
        cx="0"
        cy="0"
        r="1"
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(18 8) rotate(90) scale(39)"
      >
        <stop offset="0.346154" stopColor="white" />
        <stop offset="0.913462" stopOpacity="0" />
      </radialGradient>
      <clipPath id="clip0_151_8">
        <rect width="22" height="22" fill="white" transform="translate(7 7)" />
      </clipPath>
    </defs>
  </svg>
);
// https://antimetal.com/   -- For ref
