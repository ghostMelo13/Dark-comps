"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { filter } from "motion/react-client";
import { useEffect, useMemo, useRef, useState } from "react";

type AccordionItem = { label: string; data: string };

export default function Dark22() {
  const containerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [dims, setDims] = useState({ width: 0, height: 0 });

  const areaHover = useMotionValue(0);
  const areaTap = useMotionValue(0);

  // --- Springs for Magnetic Effect ---
  const springConfig = { stiffness: 600, damping: 30 };
  const magneticX = useSpring(0, springConfig); // 4. Spring for magnetic X
  const magneticY = useSpring(0, springConfig); // 4. Spring for magnetic Y

  // 3. Get dimensions on mount and set spring resting state (center)
  useEffect(() => {
    if (targetRef.current) {
      const newWidth = targetRef.current.clientWidth;
      const newHeight = targetRef.current.clientHeight;
      setDims({ width: newWidth, height: newHeight });
      // Set springs to resting center position
      magneticX.set(newWidth / 2);
      magneticY.set(newHeight / 2);
    }
  }, [magneticX, magneticY]); // Runs once on mount
  // --- Transforms for Magnetic Effect ---
  const MAX_PULL = 20; // How many pixels to pull at the edge
  const translateX = useTransform(
    magneticX,
    [0, dims.width / 2, dims.width],
    [-MAX_PULL, 0, MAX_PULL]
  );
  const translateY = useTransform(
    magneticY,
    [0, dims.height / 2, dims.height],
    [-MAX_PULL, 0, MAX_PULL]
  );
  // 6. Handler for pointer move
  const onPointerMove = (e: React.PointerEvent) => {
    if (!targetRef.current) return;
    const bounds = targetRef.current.getBoundingClientRect();
    const relX = e.clientX - bounds.left;
    const relY = e.clientY - bounds.top;
    magneticX.set(relX);
    magneticY.set(relY);
  };

  const mouseOnAreaEnter = () => {
    areaHover.set(1);
  };

  const mouseOnAreaLeave = () => {
    areaHover.set(0);
    areaTap.set(0);
  };

  const onTapStart = () => {
    areaTap.set(1);
  };
  const onTapEnd = () => {
    areaTap.set(0);
  };

  return (
    <ShowcaseContainer>
      <div
        className="w-full h-full flex flex-col gap-8 items-center justify-center cursor-none"
        ref={containerRef}
      >
        <motion.div
          className="flex"
          ref={targetRef} // 1. Add the ref here
          // 8. Apply the magnetic translation
          // style={{
          //   x: translateX,
          //   y: translateY,
          // }}
          // onPointerMove={onPointerMove}    // For magnetic pull effect
          onMouseEnter={mouseOnAreaEnter}
          onMouseLeave={mouseOnAreaLeave}
          onMouseDown={onTapStart} // <-- 4. Add mouse down handler
          onMouseUp={onTapEnd}
          whileTap={{ scale: 0.94 }}
        >
          <span className="rotate-90 select-none">
            <ChevronDown className="size-8" />
          </span>
          <span className="text-2xl text-zinc-200 select-none">Appearance</span>
        </motion.div>

        <Cursor containerRef={containerRef} areaHover={areaHover} areaTap={areaTap} />
      </div>
    </ShowcaseContainer>
  );
}

export function Cursor({
  containerRef,
  areaHover,
  areaTap,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
  areaHover: MotionValue<number>;
  areaTap: MotionValue<number>;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 500, damping: 40 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 40 });

  const smoothAreaHover = useSpring(areaHover, {
    stiffness: 500,
    damping: 30,
  });
  const smoothAreaTap = useSpring(areaTap, {
    stiffness: 500,
    damping: 30,
  });

  const scaleOnTap = useTransform(smoothAreaTap, [0, 1], [1, 0.94]);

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

  const width = useTransform(smoothAreaHover, [0, 1], [15, 170]);
  const height = useTransform(smoothAreaHover, [0, 1], [15, 40]);
  const borderRadius = useTransform(smoothAreaHover, [0, 1], ["50%", "8px"]);
  const backgroundColor = useTransform(smoothAreaHover, [0, 1], ["#969696", "#696969"]);
  const opacityTop = useTransform(smoothAreaHover, [0, 1], [1, 0.4]);

  return (
    <motion.div
      layout
      style={{
        x: springX,
        y: springY,
        scale: scaleOnTap,
        translateX: "-50%",
        translateY: "-50%",
        position: "absolute",
        top: 0,
        left: 0,
        width: width,
        height: height,
        borderRadius: borderRadius,
        backgroundColor: backgroundColor,
        pointerEvents: "none",
        zIndex: 0,
        opacity: opacityTop,
      }}
      // transition={{
      //   type: "spring",
      // }}
    />
  );
}

const ChevronDown = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"
    {...props}
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M6 9l6 6l6 -6" />
  </svg>
);
