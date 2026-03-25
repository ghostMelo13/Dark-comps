"use client";
import { cn } from "@/lib/utils";
import { HTMLProps, useEffect, useMemo, useState } from "react";

export default function Disco() {
  const gridArr = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
  ];

  const cols = gridArr[0]?.length ?? 0;
  const total = useMemo(() => gridArr.length * cols, [gridArr.length, cols]);

  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (total <= 0) return;

    const shuffle = (arr: number[]) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const intervalMs = 650; // one box after another
    const blinkMs = 180; // how long each blink lasts

    let isMounted = true;

    let order = shuffle(Array.from({ length: total }, (_, i) => i));
    let step = 0;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const timerId = window.setInterval(() => {
      if (!isMounted) return;

      if (timeoutId) clearTimeout(timeoutId);

      const idx = order[step];
      setActiveIdx(idx);
      setActiveColor(colorMixer());

      timeoutId = setTimeout(() => {
        if (!isMounted) return;
        setActiveIdx(null);
        setActiveColor(null);
      }, blinkMs);

      step += 1;
      if (step >= total) {
        step = 0;
        order = shuffle(Array.from({ length: total }, (_, i) => i)); // reshuffle each cycle
      }
    }, intervalMs);

    // start immediately
    // setActiveIdx(order[0]);
    // timeoutId = setTimeout(() => {
    //   if (!isMounted) return;
    //   setActiveIdx(null);
    // }, blinkMs);

    return () => {
      isMounted = false;
      window.clearInterval(timerId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [total]);

  function colorMixer() {
    const R = Math.floor(Math.random() * 255);
    const G = Math.floor(Math.random() * 255);
    const B = Math.floor(Math.random() * 255);
    // console.log(`rgb(${R}, ${G}, ${B})`)
    return `rgb(${R}, ${G}, ${B})`;
  }

  return (
    <div className="min-h-screen bg-zinc-900 flex flex-col gap-3 justify-center items-center">
      <div className="flex flex-col items-center gap-4">
        <h2 className="text-2xl text-white">Grid Boii</h2>

        <div className="aspect-square size-160 border border-zinc-800 [&>:last-child>*]:border-b-0">
          {gridArr.map((row, rowIdx) => (
            <div className="flex" key={`boxGroup-${rowIdx}`}>
              {row.map((n, colIdx) => {
                const boxIdx = rowIdx * cols + colIdx;
                const isActive = activeIdx === boxIdx;

                return (
                  <Box
                    key={`box-${rowIdx}-${colIdx}`}
                    className={[
                      "flex flex-1 aspect-square items-center justify-center border-r border-b text-white tabular-nums last:border-r-0",
                      "border-cyan-900 transition-colors duration-150",
                      // isActive ? "bg-cyan-500/30 border-cyan-200 animate-pulse" : "bg-transparent",
                      // isActive ? `bg-[${colorMixer()}]` : "bg-transparent",
                    ].join(" ")}

                    style={isActive ? { backgroundColor: activeColor ?? undefined } : undefined}
                  >
                    {n}
                  </Box>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Box = (props: HTMLProps<HTMLDivElement>) => {
  return <div {...props} />;
};