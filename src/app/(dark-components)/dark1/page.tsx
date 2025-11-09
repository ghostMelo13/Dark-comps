// Wavvy text effect

"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, transform } from "motion/react";

export default function WavvyText() {
  const text = " Waaaavvy";

  return (
    <ShowcaseContainer>
      <div className="relative w-full h-full flex justify-center items-center overflow-hidden bg-black">
        <div className="text-white text-6xl font-sans flex">
          Yoo That&apos;s
          {text.split("").map((char, index) => (
            <motion.span
              key={index}
              className="inline-block"
              style={{ willChange: "transform" }}
              animate={{
                translateY: [0, -16, 0, 16, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: ["easeOut", "easeIn", "easeOut", "easeIn"],
                delay: index * 0.18,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
          .
        </div>
      </div>
    </ShowcaseContainer>
  );
}
