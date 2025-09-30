"use client"

import React, { useEffect, useState } from "react";

export default function LiftSystem() {

  const floors = Array.from({ length: 10 }, (_, i) => i).reverse();
  // console.log('flrs', floors);

  const [liftAFloor, setLiftAFloor] = useState<number>(0);
  const [liftBFloor, setLiftBFloor] = useState<number>(0);
  const [pickOrder, setPickOrder] = useState<number[]>([]);
  const [pickFloor, setPickFloor] = useState<number>(0);
  const [isMoving, setIsMoving] = useState<boolean>(false);

  const handleUpClick = (floor: number) => {
    if (isMoving) return;

    setPickOrder(prev => {
      return [...prev, floor];
    });
  }

  useEffect(() => {
    console.log("pickOrder", pickOrder);
    if (pickOrder.length === 0 || isMoving) return;
    const targetFloor = pickOrder[0];
    setIsMoving(true);

    // const currentFloor = liftBFloor;
    const moveLift = (currentFloor: number, targetFloor: number) => {
      if (currentFloor === targetFloor) {
        setPickOrder(prev => prev.slice(1));
        setIsMoving(false);
        return;
      }

      const nextFloor = currentFloor < targetFloor ? currentFloor + 1 : currentFloor - 1;

      setTimeout(() => {
        setLiftBFloor(nextFloor);
        moveLift(nextFloor, targetFloor);
      }, 1000);
    }

    moveLift(liftBFloor, targetFloor);
  }, [pickOrder, liftBFloor, isMoving])


  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">Lift UI (UI only)</h2>

      <div className="grid grid-cols-[64px_1fr_1fr_120px] gap-3">
        {/* Column headers */}
        <div />
        <div className="text-center font-medium">Lift A</div>
        <div className="text-center font-medium">Lift B</div>
        <div className="text-center font-medium">Call</div>

        {floors.map((floor, index) => (
          <>
            {/* Floor number */}
            <div key={`label-${floor}`} className="flex items-center justify-center text-lg select-none">
              {floor}
            </div>

            {/* Lift A shaft cell */}
            <button
              key={`a-${floor}`}
              onClick={() => setLiftAFloor(floor)}
              className={[
                "h-12 w-full border rounded-sm transition-colors",
                liftAFloor === floor ? "bg-emerald-500/80 text-black" : "bg-background/40 hover:bg-foreground/10"
              ].join(" ")}
            >
              {liftAFloor === floor ? "A" : ""}
            </button>

            {/* Lift B shaft cell */}
            <button
              key={`b-${floor}`}
              onClick={() => setLiftBFloor(floor)}
              className={[
                "h-12 w-full border rounded-sm transition-colors",
                liftBFloor === floor ? "bg-sky-500/80 text-black" : "bg-background/40 hover:bg-foreground/10",
              ].join(" ")}
            >
              {liftBFloor === floor ? "B" : ""}
            </button>

            {/* Up/Down buttons */}
            <div key={`controls-${floor}`} className="flex items-center gap-2">
              <button
                className="px-3 py-1 text-sm border rounded hover:bg-foreground/10 disabled:opacity-40"
                disabled={floor === floors[0]}
                onClick={() => {
                  /* UI only: optionally show intent by selecting lift A as example */
                  console.log("floor", floor);
                  console.log("inx", index);
                  // setLiftBFloor(floor);
                  // setPickFloor(floor);
                  handleUpClick(floor);
                }}
              >
                Up
              </button>
              <button
                className="px-3 py-1 text-sm border rounded hover:bg-foreground/10 disabled:opacity-40"
                disabled={floor === floors[floors.length - 1]}
                onClick={() => {
                  /* UI only */
                  handleUpClick(floor);
                }}
              >
                Down
              </button>
            </div>
          </>
        ))}
      </div>
    </div>
  )
}