"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
// Import the hooks we need from Framer Motion
import { motion, useMotionValue, useTransform } from "framer-motion"; // "motion/react" is an alias
import { useEffect, useState } from "react";
// I removed the unused imports

export default function StatusChips() {
  const [value, setValue] = useState<number>(30);

  // 1. Create a motionValue to track the progress
  // We'll update this manually, so it doesn't cause React re-renders
  const progress = useMotionValue(value);

  // 2. Create transformations based on the progress
  // A. Transform progress (0-100) into an x-position ("0%" to "100%")
  const x = useTransform(progress, [0, 100], ["8px", "233px"]);

  // B. Transform progress (0-100) into a scale (0.5 to 1.2)
  const scale = useTransform(progress, [0, 100], [0.5, 1.2]);

  // C. (Bonus) Create a transform to round the number for clean display
  const rounded = useTransform(progress, (latest) => Math.round(latest));

  // 3. Sync the React state `value` with the `progress` motionValue
  useEffect(() => {
    progress.set(value);
  }, [value, progress]);

  return (
    <ShowcaseContainer>
      <div className="w-full relative h-full flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          {/* This div acts as the relative container for the 
            absolutely positioned tooltip 
          */}
          <div className="relative w-[240px]">
            {/* The Tooltip */}
            <motion.div
              className="absolute bottom-full mb-2 w-10 h-10 rounded-lg bg-white text-black flex items-center justify-center font-bold"
              style={{
                x, // Apply the x-position transform
                scale, // Apply the scale transform
                translateX: "-50%", // Center the tooltip over the x point
                originY: 1, // Scale from the bottom-center
              }}
            >
              {/* This motion.span's child is the `rounded` motionValue.
                It will update without re-rendering the component.
              */}
              <motion.span>{rounded}</motion.span>
            </motion.div>

            {/* The Slider */}
            <input
              type="range"
              className="w-[240px] rounded-lg"
              min={0}
              max={100}
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
            />
          </div>
          {/* <div className="text-sm opacity-70">Value: {value}</div> */}
        </div>
      </div>
    </ShowcaseContainer>
  );
}
