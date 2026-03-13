"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import {
  motion,
  animate,
  useMotionValue,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useCallback, useRef } from "react";

const LINE_COUNT = 12;
const CYCLE_DURATION = 1.2;

// Line lengths (x2 - x1) for stroke-dasharray
const LINE_DATA = [
  {
    len: 45.3347 - 4.5,
    x1: "4.5",
    y1: "-4.5",
    x2: "45.3347",
    y2: "-4.5",
    transform: "matrix(-0.152908 0.98824 -0.987648 -0.156688 55.0483 1.13147)",
    strokeWidth: "9",
  },
  {
    len: 53.8595 - 5.5,
    x1: "5.5",
    y1: "-5.5",
    x2: "53.8595",
    y2: "-5.5",
    transform: "matrix(0.414397 0.910096 -0.906112 0.423037 22.521 2.84235)",
    strokeWidth: "11",
  },
  {
    len: 53.4765 - 5.5,
    x1: "5.5",
    y1: "-5.5",
    x2: "53.4765",
    y2: "-5.5",
    transform: "matrix(0.829613 0.558338 -0.548732 0.835998 2.00513 24.3801)",
    strokeWidth: "11",
  },
  {
    len: 46.2307 - 3,
    x1: "3",
    y1: "-3",
    x2: "46.2307",
    y2: "-3",
    transform: "matrix(0.99859 0.053077 -0.0515079 0.998673 0 52.8046)",
    strokeWidth: "6",
  },
  {
    len: 45.4239 - 4,
    x1: "4",
    y1: "-4",
    x2: "45.4239",
    y2: "-4",
    transform: "matrix(0.82619 -0.563391 0.553776 0.832666 14.0356 80.6497)",
    strokeWidth: "8",
  },
  {
    len: 46.6294 - 3,
    x1: "3",
    y1: "-3",
    x2: "46.6294",
    y2: "-3",
    transform: "matrix(0.592289 -0.805725 0.798569 0.601903 25.9133 95.1675)",
    strokeWidth: "6",
  },
  {
    len: 45.837 - 4,
    x1: "4",
    y1: "-4",
    x2: "45.837",
    y2: "-4",
    transform: "matrix(0.14059 -0.990068 0.989566 0.144079 51.1294 101.131)",
    strokeWidth: "8",
  },
  {
    len: 45.6673 - 4,
    x1: "4",
    y1: "-4",
    x2: "45.6673",
    y2: "-4",
    transform: "matrix(-0.5385 -0.842626 0.836425 -0.548081 79.8804 90.595)",
    strokeWidth: "8",
  },
  {
    len: 46.4615 - 3,
    x1: "3",
    y1: "-3",
    x2: "46.4615",
    y2: "-3",
    transform: "matrix(-0.788438 -0.615114 0.605531 -0.795822 91.1294 80.1836)",
    strokeWidth: "6",
  },
  {
    len: 45.7387 - 3.5,
    x1: "3.5",
    y1: "-3.5",
    x2: "45.7387",
    y2: "-3.5",
    transform: "matrix(-0.992523 -0.122054 0.119081 -0.992885 100 57.7992)",
    strokeWidth: "7",
  },
  {
    len: 45.753 - 3.5,
    x1: "3.5",
    y1: "-3.5",
    x2: "45.753",
    y2: "-3.5",
    transform: "matrix(-0.98069 0.195568 -0.190914 -0.981607 98.429 38.5924)",
    strokeWidth: "7",
  },

  {
    len: 51.9884 - 6,
    x1: "6",
    y1: "-6",
    x2: "51.9884",
    y2: "-6",
    transform: "matrix(-0.617759 0.786367 -0.778779 -0.627299 80.937 7.20441)",
    strokeWidth: "12",
  },
];

type LineData = (typeof LINE_DATA)[number];

type AnimatedLineProps = {
  line: LineData;
  index: number;
  phase: MotionValue<number>;
  mode: MotionValue<number>;
};

function AnimatedLine({ line, index, phase, mode }: AnimatedLineProps) {
  const strokeDashoffset = useTransform([phase, mode], (values: number[]) => {
    const [p, m] = values;
    // Treat mode as 0..1 blend (not a boolean)
    if (m <= 0.001) return 0;

    const linePhase = (p + index / LINE_COUNT) % 1;
    const t = 1 - Math.abs(linePhase * 2 - 1);

    // Fade the offset out as mode -> 0
    return (-line.len + 14) * t * m;
  });

  const filter = useTransform([phase, mode], (values: number[]) => {
    const [p, m] = values;
    if (m <= 0.001) return "none";

    const linePhase = (p + index / LINE_COUNT) % 1;
    const t = 1 - Math.abs(linePhase * 2 - 1);

    // Fade blur out as mode -> 0
    return `blur(${t * 3 * m}px)`;
  });

  return (
    <motion.line
      data-animate="ray"
      data-index={index}
      x1={line.x1}
      y1={line.y1}
      x2={line.x2}
      y2={line.y2}
      transform={line.transform}
      stroke="#B55D3D"
      strokeWidth={line.strokeWidth}
      strokeLinecap="round"
      strokeDasharray={`${line.len} ${line.len}`}
      style={{ strokeDashoffset, filter }}
    />
  );
}

type Dark41Props = {
  repeat?: boolean;
};

export default function Dark41({ repeat = true }: Dark41Props) {
  const phase = useMotionValue(0);
  const mode = useMotionValue(0);
  const controlsRef = useRef<ReturnType<typeof animate> | null>(null);

  const runLoadingAnimation = useCallback(() => {
    mode.set(1);
    phase.set(0);

    controlsRef.current = animate(phase, 1, {
      duration: CYCLE_DURATION,
      repeat: repeat ? Infinity : 0,
      ease: "linear",
      ...(repeat
        ? {}
        : {
          onComplete: () => {
            mode.set(0);
            phase.set(0);
          },
        }),
    });
  }, [repeat, phase, mode]);

  const resetToIdle = useCallback(() => {
    controlsRef.current?.stop?.();
    controlsRef.current = null;
    // Animate into idle (instead of jump)
    animate(mode, 0, { duration: 0.45, ease: "linear" });
    animate(phase, 0, { duration: 0.55, ease: "linear" });
  }, [phase, mode]);

  return (
    <ShowcaseContainer>
      <div
        className={cn(
          "w-full h-full flex flex-col items-center justify-center gap-6 text-zinc-200"
        )}
      >
        <motion.div className="px-4 py-2 rounded-md ">
          <svg
            className="size-10"
            width="100"
            height="102"
            viewBox="0 0 100 102"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g>
              {LINE_DATA.map((line, i) => (
                <AnimatedLine key={i} line={line} index={i} phase={phase} mode={mode} />
              ))}
            </g>
          </svg>
        </motion.div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={resetToIdle}
            className="px-4 py-1.5 text-sm bg-zinc-900 hover:bg-zinc-800 rounded-full cursor-pointer select-none"
          >
            Idle
          </button>
          <button
            type="button"
            onClick={runLoadingAnimation}
            className="px-4 py-1.5 text-sm bg-zinc-900 hover:bg-zinc-800 rounded-full cursor-pointer select-none"
          >
            Loading
          </button>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
