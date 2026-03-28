"use client";
import { HTMLProps, useEffect, useMemo, useState } from "react";

function getSpiralTraversalIndices(rowCount: number, columnCount: number) {
  const traversal: number[] = [];
  console.log("clumnCont", columnCount);

  let topRow = 0;
  let bottomRow = rowCount - 1;
  let leftColumn = 0;
  let rightColumn = columnCount - 1;

  while (topRow <= bottomRow && leftColumn <= rightColumn) {
    // Traverse top edge (left -> right)
    for (let col = leftColumn; col <= rightColumn; col += 1) {
      traversal.push(topRow * columnCount + col);
    }
    topRow += 1;

    // Traverse right edge (top -> bottom)
    for (let row = topRow; row <= bottomRow; row += 1) {
      traversal.push(row * columnCount + rightColumn);
    }
    rightColumn -= 1;

    // Traverse bottom edge (right -> left)
    if (topRow <= bottomRow) {
      for (let col = rightColumn; col >= leftColumn; col -= 1) {
        traversal.push(bottomRow * columnCount + col);
      }
      bottomRow -= 1;
    }

    // Traverse left edge (bottom -> top)
    if (leftColumn <= rightColumn) {
      for (let row = bottomRow; row >= topRow; row -= 1) {
        traversal.push(row * columnCount + leftColumn);
      }
      leftColumn += 1;
    }
  }

  return traversal;
}

export default function Disco() {
  const gridArr = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
  ];

  const cols = gridArr[0]?.length ?? 0;
  const total = gridArr.length * cols;

  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (total <= 0) return;

    const intervalMs = 650; // one box after another
    const blinkMs = 180; // how long each blink lasts
    let isMounted = true;

    const spiralTraversal = getSpiralTraversalIndices(gridArr.length, cols);
    console.log("spiralTraversal - - -", spiralTraversal);
    let traversalStep = 0;

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const timerId = window.setInterval(() => {
      if (!isMounted) return;

      if (timeoutId) clearTimeout(timeoutId);

      const boxIndexToBlink = spiralTraversal[traversalStep];
      setActiveIdx(boxIndexToBlink);
      setActiveColor(colorMixer());

      timeoutId = setTimeout(() => {
        if (!isMounted) return;
        setActiveIdx(null);
        setActiveColor(null);
      }, blinkMs);

      traversalStep = (traversalStep + 1) % spiralTraversal.length;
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
  }, [cols, gridArr.length, total]);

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
                    style={
                      isActive ? { backgroundColor: activeColor ?? undefined } : undefined
                    }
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
