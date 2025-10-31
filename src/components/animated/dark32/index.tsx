"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { easeOut, motion, useAnimate } from "motion/react";
import { useEffect, useState } from "react";

export default function Dark32() {
  const [expanded, setExpand] = useState(false);
  const [headerScope, headerAnimate] = useAnimate();

  useEffect(() => {
    if (!headerScope.current) return;
    if (expanded) {
      headerAnimate(
        headerScope.current,
        { opacity: 1, y: -35, scale: 1 },
        { duration: 0.19, delay: 0.17, ease: easeOut }
      );
    } else {
      headerAnimate(
        headerScope.current,
        { opacity: 0, y: 30, scale: 0.8 },
        { duration: 0.2, ease: "easeIn" }
      );
    }
  }, [expanded, headerAnimate, headerScope]);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">
        <motion.div
          layout
          className={cn(
            "relative flex flex-col w-[15rem] min-h-[13rem]",
            expanded && "gap-[6px]"
          )}
          onClick={() => setExpand((prev) => !prev)}
        >
          <motion.div
            layout
            transition={{
              type: "spring",
              bounce: 0.2,
            }}
            className={cn(
              expanded ? "relative scale-100" : "scale-110 absolute top-0",
              "z-10 w-full h-[3.5rem] rounded-xl bg-white"
            )}
          />
          <motion.div
            layout
            transition={{
              type: "spring",
              bounce: 0.2,
            }}
            className={cn(
              expanded
                ? "relative bg-white"
                : "absolute top-0 -translate-y-2 w-full scale-100 bg-white/50",
              "z-[8] h-[3.5rem] rounded-xl"
            )}
          />
          <motion.div
            layout
            transition={{
              type: "spring",
              bounce: 0.2,
            }}
            className={cn(
              expanded
                ? "relative bg-white"
                : "absolute top-0 -translate-y-4 scale-90 bg-white/20",
              "z-[6] w-full h-[3.5rem] rounded-xl  "
            )}
          />
          <div
            ref={headerScope}
            className="flex gap-4 items-center justify-between w-full absolute  opacity-0 will-change-transform"
          >
            <div className="text-zinc-100 font-medium cursor-default">Notifications</div>
            <div className="text-xs py-1 px-3 bg-zinc-800 text-zinc-100 rounded-full hover:bg-zinc-100 hover:text-zinc-900 duration-200 ease-out cursor-pointer">
              Collapse
            </div>
          </div>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}
