// --- Vertical Nav Menu ---
"use client"
import NavMenu from "@/components/custom/vertical-nav";
import { cn } from "@/lib/utils";
import { motion, useAnimate } from "motion/react";
import { useEffect, useState } from "react";

export default function InteractiveNavMenu() {
  const checkBoxTexts = ["Wake up in delusion that you are best in your field", "Become humbled by a junior", "Now google all day how become a better skibidi dev "]
  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="w-[80%] min-h-[70%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <NavMenu />
      </div>
    </div>
  )
}
