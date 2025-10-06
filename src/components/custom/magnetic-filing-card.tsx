"use client"

import React from "react"

import { useRef, useCallback } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "motion/react"
import type { MotionValue } from "motion/react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, Mail, Info } from "lucide-react"

interface FilingProps {
  x: number
  y: number
  mx: MotionValue<number>
  my: MotionValue<number>
  hover: MotionValue<number>
}

const Filing = ({ x, y, mx, my, hover }: FilingProps) => {
  const angle = useTransform([mx, my], ([mxVal, myVal]: number[]) => Math.atan2(myVal - y, mxVal - x))
  const rotate = useTransform([angle, hover], ([a, h]: number[]) => `${a * h}rad`)

  return (
    <motion.div
      className="absolute w-3 h-[1px] bg-white origin-left rounded-sm will-change-transform"
      style={{ left: x - 6, top: y - 1, rotate }}
    />
  )
}

export default function MagneticFilingsCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  // Generate grid of filing positions (memoized)
  const gridSize = 20;
  const cardWidth = 400;
  const cardHeight = 400;
  const filings = React.useMemo(() => {
    const arr: Array<{ x: number, y: number }> = []
    for (let x = gridSize; x < cardWidth; x += gridSize) {
      for (let y = gridSize; y < cardHeight; y += gridSize) {
        arr.push({ x, y })
      }
    }
    return arr
  }, [gridSize, cardWidth, cardHeight]);

  // Shared Motion values for pointer (single spring used by all filings)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const mxSpring = useSpring(mx, { stiffness: 250, damping: 29, mass: 0.6 });
  const mySpring = useSpring(my, { stiffness: 250, damping: 29, mass: 0.6 });
  const hoverMV = useMotionValue<number>(0);
  const hoverSpring = useSpring(hoverMV, { stiffness: 200, damping: 24, mass: 0.6 });


  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }, [mx, my])

  const handlePointerEnter = () => {
    hoverMV.set(1)
  }

  const handlePointerLeave = () => {
    hoverMV.set(0)
  }

  return (
    <div className="bg-transparent p-8 flex items-center justify-center">
      <Card className="w-fit p-0 bg-black border border-dashed rounded-[0px] border-zinc-800">
        {/* <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-medium text-foreground">Magnetic filings</h2>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" className="bg-primary text-primary-foreground">
              <Lock className="w-4 h-4 mr-2" />
              Unlock source
            </Button>
            <Button variant="ghost" size="sm">
              <Mail className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Info className="w-4 h-4" />
            </Button>
          </div>
        </div> */}

        <div
          ref={cardRef}
          className="relative w-[400px] h-[400px] bg-black rounded-[0px]"
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
        >
          {filings.map((p, i) => (
            <Filing key={i} x={p.x} y={p.y} mx={mxSpring} my={mySpring} hover={hoverSpring} />
          ))}
          <div className="absolute -top-[1px] -left-[1px] w-[10px] h-[10px] border-t border-l border-zinc-500 z-10" />
          <div className="absolute -top-[1px] -right-[1px] w-[10px] h-[10px] border-t border-r border-zinc-500 z-10" />
          <div className="absolute -bottom-[1px] -right-[1px] w-[10px] h-[10px] border-b border-r border-zinc-500 z-10" />
          <div className="absolute -bottom-[1px] -left-[1px] w-[10px] h-[10px] border-b border-l border-zinc-500 z-10" />
          <div className="border-none h-[8rem] bg-black w-full absolute bottom-0 text-white">
            <div className="mt-2 ml-3 text-lg font-medium text-zinc-400">Developers</div>
            <div className="mt-3 ml-3 text-sm font-normal text-zinc-100">
              Debugging logic is easy—debugging vibes is harder
            </div>
          </div>
        </div>

      </Card>
    </div>
  )
}
