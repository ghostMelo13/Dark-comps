"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Dark36() {
  const TEXTS = ["Collection", "Get Started", "Exploration", "Go Start Now"];

  const [text, setText] = useState("Get Started");

  useEffect(() => {
    const interval = setInterval(() => {
      setText(TEXTS[Math.floor(Math.random() * TEXTS.length)]);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <ShowcaseContainer>
      <div className="relative w-full h-full flex flex-col gap-8 items-center justify-center overflow-hidden">
        <motion.button className="px-5 py-2 text-zinc-300 font-semibold rounded-xl text-3xl flex items-center justify-center w-[9rem] cursor-pointer select-none">
          <Morph>{text}</Morph>
        </motion.button>
      </div>
    </ShowcaseContainer>
  );
}

function Morph({ children }: { children: string | string[] }) {
  function generateKeys(text: string) {
    const charCount: { [key: string]: number } = {};
    return text.split("").map((char) => {
      if (!charCount[char]) {
        charCount[char] = 0;
      }
      const key = `${char}-${charCount[char]}`;
      charCount[char]++;
      return { char, key };
    });
  }

  const textToDisplay = generateKeys(children as string);

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {textToDisplay.map(({ char, key }) => (
        <motion.span
          key={key}
          layoutId={key}
          className="inline-block text-inherit"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.25,
            type: "spring",
            bounce: 0,
            opacity: {
              duration: 0.35,
              type: "spring",
              bounce: 0,
            },
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </AnimatePresence>
  );
}
