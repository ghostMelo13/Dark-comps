"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { filter } from "motion/react-client";
import { useMemo, useState } from "react";

const skeleton = {};

export default function Dark36() {
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center  perspective-[1000px]">
        <div className="[transform-style:preserve-3d] mt-[100px] ">
          <motion.div
            initial={{ translateY: "-3%" }}
            whileHover={{ translateY: "-29%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="p-4 flex flex-col gap-2 border-2 border-[rgba(255,255,255,.1)] bg-[rgba(40,40,40,0.4)] hover:bg-[rgba(130,130,130,0.2)] w-[26rem] h-[115px] rounded-lg backdrop-blur-[10px] cursor-default group"
            transformTemplate={(_, gen) =>
              `skewY(-4deg) rotateX(-14deg) rotateY(20deg) translateX(-10px) translateZ(50px) ${gen}`
            }
          >
            <div className="text-sm text-zinc-600 group-hover:text-red-300">
              Off track
            </div>
            <div className="text-sm">
              Unexpected roadblocks forced us to take a different path
            </div>
            <div className="text-sm text-zinc-500">Oct 14</div>
          </motion.div>
          <motion.div
            initial={{ translateY: "-75%" }}
            whileHover={{ translateY: "-99%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="p-4 flex flex-col gap-2 border-2 border-[rgba(255,255,255,.1)] bg-[rgba(40,40,40,0.4)] hover:bg-[rgba(130,130,130,0.2)] w-[26rem] h-[115px] rounded-lg backdrop-blur-[10px] cursor-default group"
            transformTemplate={(_, gen) =>
              `skewY(-4deg) rotateX(-14deg) rotateY(20deg) translateX(30px) translateZ(40px) ${gen}`
            }
          >
            <div className="text-sm text-zinc-600 group-hover:text-yellow-300">
              At risk
            </div>
            <div className="text-sm">Progress slowed down last week because...</div>
            <div className="text-sm text-zinc-500">Oct 9</div>
          </motion.div>
          <motion.div
            initial={{ translateY: "-155%" }}
            whileHover={{ translateY: "-165%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="p-4 flex flex-col gap-2 border-2 border-[rgba(255,255,255,.1)] bg-[rgba(40,40,40,0.4)] hover:bg-[rgba(130,130,130,0.2)] w-[26rem] h-[115px] rounded-lg backdrop-blur-[10px] cursor-default group"
            transformTemplate={(_, gen) =>
              `skewY(-4deg) rotateX(-14deg) rotateY(20deg) translateX(14%) translateZ(80px) ${gen}`
            }
          >
            <div className="text-sm text-green-300">On track</div>
            <div className="text-sm">We are ready to launch next Thursday</div>
            <div className="text-sm text-zinc-500">Sept 8</div>
          </motion.div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
