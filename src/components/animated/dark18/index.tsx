"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useRef, useState } from "react";

export default function SwipeActions() {
  const [disabled, setDisabled] = useState(false);
  const [leftXOff, setLeftXOff] = useState(0);
  const [rightXOff, setRightXOff] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const offsetX = useMotionValue(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);

  // Add spring values
  const leftSpring = useSpring(0, {
    stiffness: 300,
    damping: 30,
    restDelta: 0.01,
  });

  const rightSpring = useSpring(0, {
    stiffness: 300,
    damping: 30,
    restDelta: 0.01,
  });

  // const xDiff = useTransform(springX, [0, 140, 286], [-15, 0, 15]); // Adjust range as needed
  // const yDiff = useTransform(springY, [0, 160, 318], [-15, 0, 15]); // Slightly less rotation for glow

  const handleMouseDown = (e: MouseEvent | ReactMouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    const delta = e.clientX - startX.current;
    const bounds = containerRef?.current?.getBoundingClientRect();
    // console.log(delta);

    if (bounds) {
      const containerWidth = bounds.width;
      const containerCenter = bounds.left + containerWidth / 2;
      const threshold = 80;

      const dragDirection = delta > 0 ? "right" : "left";
      const distanceFromCenter = Math.abs(e.clientX - containerCenter);
      const normalizedDistance = Math.min(distanceFromCenter / (containerWidth / 2), 1);
      console.log("dir", dragDirection, "nd", normalizedDistance);
      if (dragDirection === "right") {
        // Dragging right - modify leftXOff
        setLeftXOff(normalizedDistance * 100); // Scale to 0-100
        setRightXOff(0); // Reset right
      } else {
        // Dragging left - modify rightXOff
        setRightXOff(normalizedDistance * 100); // Scale to 0-100
        setLeftXOff(0); // Reset left
      }

      // setXOff(Math.max(0, Math.min(e.clientX - bounds.left, bounds.width)));         // Left
      // setLeftXOff(Math.max(0, Math.min(bounds.right - e.clientX, bounds.width)));         // Right
    }

    offsetX.set(delta);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    offsetX.set(0); // reset on release
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <ShowcaseContainer>
      <div className="w-full relative h-full flex flex-col items-center justify-center border border-cyan-900">
        {leftXOff} -- {rightXOff}
        <div
          className="relative w-[24rem] h-20 border rounded-lg border-zinc-900 flex items-center justify-center overflow-hidden"
          ref={containerRef}
          onMouseDown={handleMouseDown}
        >
          <motion.div
            style={{
              transform: `translateX(${leftXOff}%)`,
              // opacity: leftXOff > 0 ? 0.8 : 0,
            }}
            className="absolute h-full w-full flex right-full bg-pink-700"
          ></motion.div>
          <motion.div
            style={{
              transform: `translateX(-${rightXOff}%)`,
              // opacity: rightXOff > 0 ? 0.8 : 0,
            }}
            className="absolute h-full w-full flex left-full bg-cyan-900"
          ></motion.div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}

// Take ref and build it slowly -- https://examples.motion.dev/react/swipe-actions
