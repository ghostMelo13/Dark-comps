// Mouse follow -- comps

"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import {
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";

export default function MouseFollow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textHover = useMotionValue(0);

  const mouseOnTextEnter = () => {
    textHover.set(1);
  };

  const mouseOnTextLeave = () => {
    textHover.set(0);
  };

  return (
    <ShowcaseContainer>
      <div
        className="relative w-full h-full flex justify-center items-center overflow-hidden cursor-none"
        ref={containerRef}
      >
        <div
          className="font-mono tracking-wide cursor-none"
          onMouseEnter={mouseOnTextEnter}
          onMouseLeave={mouseOnTextLeave}
        >
          Do you know yourself ?
        </div>
        <Cursor containerRef={containerRef} isTextHover={textHover} />
      </div>
    </ShowcaseContainer>
  );
}

export function Cursor({
  containerRef,
  isTextHover,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isTextHover: MotionValue<number>;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 40 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [containerRef, mouseX, mouseY]);

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
        position: "absolute",
        top: 0,
        left: 0,
        width: useTransform(isTextHover, (v) => (v === 1 ? 4 : 30)),
        height: useTransform(isTextHover, (v) => (v === 1 ? 20 : 30)),
        borderRadius: useTransform(isTextHover, (v) =>
          v === 1 ? "2px" : "50%"
        ),
        backgroundColor: useTransform(isTextHover, (v) =>
          v === 1 ? "blue" : "#f5f5f5"
        ),
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}
