"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function Dark27() {
  const [opened, setOpened] = useState(false);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col items-center justify-end relative">
        <AnimatePresence mode="popLayout">
          <div className="relative w-[32rem] h-[14rem]">
            {!opened && (
              <motion.button
                layoutId="btn"
                onClick={() => setOpened(true)}
                whileTap={{ scale: 0.95 }}
                className="w-[20rem] py-2 mx-auto absolute bottom-3 left-[6rem] flex items-center justify-center rounded-full bg-zinc-100 text-zinc-950 mb-4"
              >
                <motion.span>Receive</motion.span>
              </motion.button>
            )}

            {opened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(4px)" }}
                transition={{ bounce: 0, ease: "easeOut", duration: 0.3 }}
                className="absolute bottom-3 left-[1rem] rounded-2xl mb-4 w-[30rem] pt-[14px] p-[20px] bg-[#0e0e0e] flex flex-col gap-2 border border-[#202123]"
              >
                <motion.div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <h2 className="text-xl font-medium ">Confirm</h2>
                    <span className="cursor-pointer" onClick={() => setOpened(false)}>
                      <XIcon />
                    </span>
                  </div>
                  <div className="font-medium text-base text-zinc-500">
                    Are you sure you want to receive a load of funding?
                  </div>
                </motion.div>

                <motion.div className="flex justify-between gap-2">
                  <button
                    className="py-2 px-4 w-1/2 bg-zinc-800 text-white rounded-full"
                    onClick={() => setOpened(false)}
                  >
                    Cancel
                  </button>

                  {/* This button now animates smoothly.
                    It has no 'initial' or 'animate' props.
                    'layoutId' handles everything.
                  */}
                  <motion.button
                    layoutId="btn"
                    className="py-2 px-4 w-1/2 bg-zinc-100 text-zinc-950 rounded-full"
                    onClick={() => setOpened(false)}
                  >
                    <motion.span>Receive</motion.span>
                  </motion.button>
                </motion.div>
              </motion.div>
            )}
          </div>
        </AnimatePresence>
      </div>
    </ShowcaseContainer>
  );
}

const XIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hover:stroke-{#ADADAD]/40"
  >
    <path
      d="M15 15L3 3M15 3L3 15"
      stroke="#ADADAD"
      strokeWidth="2"
      strokeLinecap="round"
      className="hover:stroke-{#ADADAD]/40"
    />
  </svg>
);
