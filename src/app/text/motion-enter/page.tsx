"use client";
import { cn } from "@/lib/utils";
import { motion, useAnimate } from "motion/react";
import { useState } from "react";

const displayText = "Dark UI is Trusted by the";
const displayText2 = "finest in the industry";
export default function WavyText() {
  // const checkBoxTexts = ["Wake up in delusion that you are best in your field", "Become humbled by a junior", "Now google all day how become a better skibidi dev "]
  const [showSecond, setShowSecond] = useState(false);

  // A very good 2 line text-component on landing pages
  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="w-[80%] min-h-[70%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <div className="flex flex-col items-start text-center text-white">
          <div className="relative h-8 flex items-center justify-center">
            <div className="flex text-[28px] leading-[28px] font-semibold tracking-tight">
              {displayText.split(" ").map((letter, idx) => (
                <motion.div
                  className="mr-[6px]"
                  key={idx}
                  initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.25, ease: "linear", delay: idx * 0.023 }}
                  onAnimationComplete={
                    idx === displayText.split(" ").length - 1
                      ? () => setShowSecond(true)
                      : undefined
                  }
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.div>
              ))}
            </div>
          </div>
          <div className="relative h-8 flex items-center justify-center w-full -mt-[6px]">
            {showSecond && (
              <div className="flex text-[28px] leading-[28px] mt-2 font-semibold mx-auto tracking-tight">
                {displayText2.split(" ").map((letter, idx) => (
                  <motion.div
                    className="mr-[6px]"
                    key={idx}
                    initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.25, ease: "linear", delay: idx * 0.023 }}
                  >
                    {letter === " " ? "\u00A0" : letter}
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
