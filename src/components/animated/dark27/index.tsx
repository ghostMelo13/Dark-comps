"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export default function Dark27() {
  const [opened, setOpened] = useState(false);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col items-center justify-end">
        <AnimatePresence mode="popLayout">
          {!opened && (
            <motion.button
              layoutId="btn"
              onClick={() => setOpened(true)}
              whileTap={{ scale: 0.95 }}
              className="w-[20rem] py-2 flex items-center justify-center rounded-full bg-zinc-100 text-zinc-950 mb-4"
            >
              <motion.span layoutId="btn-text">Receive</motion.span>
            </motion.button>
          )}

          {opened && (
            <motion.div
              initial={{ y: 140, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 140, opacity: 0 }}
              transition={{ bounce: 0, ease: "easeOut" }}
              className="rounded-2xl  w-[30rem] pt-[14px] p-[20px] bg-[#0e0e0e] flex flex-col gap-2 border border-[#202123]"
            >
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-medium ">Confirm</h2>
                <span className="cursor-pointer" onClick={() => setOpened(false)}>
                  <XIcon />
                </span>
              </div>
              <div className="font-medium text-base text-zinc-500">
                Are you sure you want to receive a load of funding?
              </div>

              <div className="flex justify-between gap-2">
                <button
                  className="py-2 px-4 w-1/2 bg-zinc-800 text-white rounded-full"
                  onClick={() => setOpened(false)}
                >
                  Cancel
                </button>
                <motion.button
                  layoutId="btn"
                  className="py-2 px-4 w-1/2 bg-zinc-100 text-zinc-950 rounded-full"
                  onClick={() => setOpened(false)}
                >
                  <motion.span layoutId="btn-text">Receive</motion.span>
                </motion.button>
              </div>
            </motion.div>
          )}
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
