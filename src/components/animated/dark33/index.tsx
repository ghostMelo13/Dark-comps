"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import {
  motion,
  useAnimate,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function Dark33() {
  const [text, setText] = useState("");
  const [lastTypeTime, setLastTypeTime] = useState(Date.now());
  const [sc, setSc] = useState(0);
  // ---------
  const speedM = useMotionValue(0);
  const scaleTransform = useTransform(speedM, [300, 100, 10, 0], [1.08, 1.6, 3.4, 1.5]);
  const scaleTrm = useSpring(scaleTransform, {
    stiffness: 300,
    damping: 20,
    bounce: 0.4,
  });

  // ---------

  const scaleMotionValue = useMotionValue(1);
  const scale = useSpring(scaleMotionValue, { stiffness: 300, damping: 20 });

  const colorOFfset = useMotionValue(120);
  const textColor = useMotionTemplate`hsl(${colorOFfset}, 100%, 60%)`;

  const remaining = 14 - text.length;
  const color =
    remaining < 5
      ? `hsl(${Math.max(0, remaining) * 10}, 100%, 60%)` // gradually more pink
      : "#aaa";

  // Use ref to store timeout so we can clear it
  const returnToNormalTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const now = Date.now();
    const speed = now - lastTypeTime;
    const newText = e.target.value;
    const newRemaining = 14 - newText.length;
    speedM.set(speed);
    // const newColor =
    //   newRemaining < 5 ? `hsl(${Math.max(0, newRemaining) * 10}, 100%, 60%)` : "#aaa";

    colorOFfset.set(Math.max(0, newRemaining) * 10);

    setLastTypeTime(now);
    setText(newText);

    // If typing fast → bigger bounce
    const bounce = speed < 100 ? 1.9 : speed < 300 ? 1.2 : 1.05;

    scaleMotionValue.set(bounce);

    // console.log("bounce", bounce, speed);
    setSc(bounce);
    console.log("bounce", sc, speed);

    // Clear any existing timeout
    if (returnToNormalTimeoutRef.current) {
      clearTimeout(returnToNormalTimeoutRef.current);
    }

    // Set timeout to return to normal scale after pause (300ms of no typing)
    returnToNormalTimeoutRef.current = setTimeout(() => {
      scaleMotionValue.set(1);
      scaleTrm.set(1.5);
    }, 140);
  };

  useEffect(() => {
    return () => {
      if (returnToNormalTimeoutRef.current) {
        clearTimeout(returnToNormalTimeoutRef.current);
      }
    };
  }, []);

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">
        <div className="flex items-center rounded-2xl py-[10px] px-4 border border-zinc-800">
          <input
            value={text}
            onChange={handleChange}
            className="bg-transparent border-none outline-none text-zinc-100 grow text-2xl"
            placeholder="Type something..."
          />

          <motion.div
            style={{
              marginLeft: "8px",
              fontWeight: 600,
              // border: "1px solid red",
              scale: scaleTrm,
              color: textColor,
            }}
            // initial={{ scale: 1, color: color }}
          >
            {remaining}
          </motion.div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
