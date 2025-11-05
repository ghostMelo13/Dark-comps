"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, useAnimate } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import "../tr.css";


export default function StatusChips() {
  const [value, setValue] = useState<number>(50);

  return (
    <ShowcaseContainer>
      <div className="w-full relative h-full  flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          <Slider value={value} onChange={setValue} min={0} max={100} />
          <input
            type="range"
            min={0}
            max={100}
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
          />
          <div className="text-sm opacity-70">Value: {value}</div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}


interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
}

function Slider({ value, onChange, min, max }: SliderProps) {
  const thumbRef = useRef<HTMLDivElement | null>(null);
  const [scope, animate] = useAnimate();

  const trackWidth = 300; // px
  const thumbWidth = 24; // px

  const clampedValue = useMemo(() => {
    if (max === min) return 0;
    return Math.min(max, Math.max(min, value));
  }, [value, min, max]);

  const thumbX = useMemo(() => {
    const ratio = (clampedValue - min) / (max - min);
    return ratio * (trackWidth - thumbWidth);
  }, [clampedValue, min, max]);

  useEffect(() => {
    if (!thumbRef.current) return;
    animate(
      thumbRef.current,
      { x: thumbX },
      { type: "spring", stiffness: 200, damping: 20 }
    );
  }, [thumbX, animate]);

  // Basic click-to-set interaction
  const onTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = e.clientX - rect.left;
    const ratio = Math.min(1, Math.max(0, pos / (trackWidth - 0)));
    const next = Math.round(min + ratio * (max - min));
    onChange(next);
  };

  return (
    <div ref={scope} className="slider-track" style={{ width: trackWidth }} onClick={onTrackClick}>
      <motion.div
        ref={thumbRef}
        className="slider-thumb"
      />
    </div>
  );
}
