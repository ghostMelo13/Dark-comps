"use client"

import type React from "react"

import { useState, useRef, useCallback } from "react"
import { motion } from "motion/react";
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Lock, Mail, Info } from "lucide-react"

interface FilingProps {
  x: number
  y: number
  mouseX: number
  mouseY: number
  isHovering: boolean
}

const Filing = ({ x, y, mouseX, mouseY, isHovering }: FilingProps) => {
  // Calculate angle from filing position to mouse position
  const angle = isHovering ? Math.atan2(mouseY - y, mouseX - x) * (180 / Math.PI) : 0 // Random angle when not hovering

  return (
    <motion.div
      className="absolute w-3 h-0.5 bg-white origin-left"
      style={{
        left: x - 6,
        top: y - 1,
      }}
      animate={{
        rotate: angle,
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 20,
        mass: 0.5,
      }}
    />
  )
}

export default function MagneticFilingsCard() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect()
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
    }
  }, [])

  const handleMouseEnter = () => {
    setIsHovering(true)
  }

  const handleMouseLeave = () => {
    setIsHovering(false)
  }

  // Generate grid of filing positions
  const filings = []
  const gridSize = 20
  const cardWidth = 400
  const cardHeight = 400

  for (let x = gridSize; x < cardWidth; x += gridSize) {
    for (let y = gridSize; y < cardHeight; y += gridSize) {
      filings.push({ x, y })
    }
  }

  return (
    <div className="bg-zinc-800 p-8 flex items-center justify-center">
      <Card className="w-fit p-6 bg-card">
        <div className="flex items-center justify-between mb-6">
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
        </div>

        <div
          ref={cardRef}
          className="relative w-[400px] h-[400px] bg-gray-900 rounded-lg overflow-hidden"
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Magnetic source indicator */}
          {/* {isHovering && (
            <motion.div
              className="absolute w-3 h-3 bg-red-500 rounded-full z-10"
              style={{
                left: mousePosition.x - 6,
                top: mousePosition.y - 6,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
            />
          )} */}

          {/* Magnetic filings */}
          {filings.map((filing, index) => (
            <Filing
              key={index}
              x={filing.x}
              y={filing.y}
              mouseX={mousePosition.x}
              mouseY={mousePosition.y}
              isHovering={isHovering}
            />
          ))}
        </div>
      </Card>
    </div>
  )
}
