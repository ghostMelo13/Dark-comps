// /exp/scroll-fadeout
"use client";
import { useScroll, useTransform, motion } from "motion/react";
import { useRef } from "react";
import "./scroll.css";

export default function Dark27() {
  const containerRef = useRef<HTMLDivElement>(null);
  const maskHeight = 62;

  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  // Create dynamic mask based on scroll progress
  const dynamicMask: any = useTransform(scrollYProgress, (progress) => {
    // Interpolate mask heights
    const topH = progress * maskHeight;
    const bottomH = (1 - progress) * maskHeight;

    const scrollbarMask = "linear-gradient(black, black)";

    return {
      maskImage: `
          linear-gradient(to bottom, transparent, black ${topH}px),
          linear-gradient(to top, transparent, black ${bottomH}px),
          ${scrollbarMask}
        `,
      maskSize: `
          calc(100% - 6px) ${topH}px,
          calc(100% - 6px) ${bottomH}px,
          6px 100%
        `,
      maskPosition: "0 0, 0 100%, 100% 0",
      maskRepeat: "no-repeat, no-repeat, no-repeat",
    };
  });

  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="relative w-[70%] h-[80%] border border-zinc-700 text-white border-dashed flex flex-col items-center justify-center">
        <div className=" border border-zinc-700 bg-zinc-900/90 rounded-xl p-1">
          <motion.div
            ref={containerRef}
            className="masked-overflow w-[24rem] flex flex-col gap-[6px] p-4"
            style={{
              maskImage: dynamicMask.maskImage,
              maskSize: dynamicMask.maskSize,
              maskPosition: dynamicMask.maskPosition,
              maskRepeat: dynamicMask.repeat,
            }}
          >
            {Array.from({ length: 20 }, (_, index) => (
              <div
                key={index}
                className="px-4 py-2 w-full bg-zinc-800 text-zinc-600 text-xl rounded-lg"
              >
                Elem 00{index}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// https://developer.mozilla.org/en-US/docs/Web/CSS/animation-timeline
// https://x.com/sorenblank/status/1982192826956849243
