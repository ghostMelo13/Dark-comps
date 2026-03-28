"use client";
import { useEffect, useState } from "react";
import "./grid.css";

export default function SpiralGrid() {
  const gridArr = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
  ];

  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    const traversalSequence = getSpiralTraversalIndices(gridArr, 5, 5);
    console.log("spiral - seq", traversalSequence);

    let traverseStep = 0;
    let timeoutId: ReturnType<typeof setTimeout> | undefined = undefined;

    const intervalId = window.setInterval(() => {
      setActiveIdx(traversalSequence[traverseStep]);

      if (timeoutId) clearTimeout(timeoutId);

      timeoutId = setTimeout(() => {
        setActiveIdx(null);
      }, 200);

      if (traverseStep === traversalSequence.length) {
        clearInterval(intervalId);
        return;
      }

      // traverseStep = (traverseStep + 1) % traversalSequence.length;
      traverseStep = traverseStep + 1;
    }, 900);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
      setActiveIdx(null);
    };
  }, []);

  return (
    <div className="page-container ">
      <h1 className="heading">Grid</h1>

      <div className="grid">
        {Array.from({ length: 5 }).map((_, rowIdx: number) => (
          <div key={`row-${rowIdx}`} className="row">
            {Array.from({ length: 5 }).map((_, colIdx: number) => {
              const cellVal = rowIdx * 5 + colIdx + 1;
              const activeCellIdx = gridArr[rowIdx][colIdx];
              const isActive = activeCellIdx === activeIdx;

              return (
                <div
                  key={`cell-${rowIdx}-${colIdx}`}
                  className="box"
                  style={{ backgroundColor: isActive ? "darkgray" : "transparent" }}
                >
                  {cellVal}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function getSpiralTraversalIndices(
  gridArr: number[][],
  rowCount: number,
  colCount: number
) {
  let rowTop = 0;
  let rowBottom = rowCount - 1;
  let leftCol = 0;
  let rightCol = colCount - 1;

  const traversal: number[] = [];

  while (rowTop <= rowBottom && leftCol <= rightCol) {
    for (let col = leftCol; col <= rightCol; col++) {
      // traversal.push(rowTop * colCount + col);
      traversal.push(gridArr[rowTop][col]);
    }
    rowTop++;

    for (let row = rowTop; row <= rowBottom; row++) {
      // traversal.push(row * colCount + rightCol);
      traversal.push(gridArr[row][rightCol]);
    }
    rightCol--;

    for (let col = rightCol; col >= leftCol; col--) {
      // traversal.push(rowBottom * colCount + col);
      traversal.push(gridArr[rowBottom][col]);
    }
    rowBottom--;

    for (let row = rowBottom; row >= rowTop; row--) {
      // traversal.push(row * colCount + leftCol);
      traversal.push(gridArr[row][leftCol]);
    }
    leftCol++;
  }

  return traversal;
}
