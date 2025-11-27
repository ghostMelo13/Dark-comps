
"use client";

import { useEffect, useState } from "react";
import { motion } from 'motion/react';
import PixelBackground from "@/components/experimental/pixel-shader";
import MorePixelBackground from "@/components/experimental/pixel-shader2";


export default function RotatingGradientButton() {

  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center text-white">

      <div className="fixed inset-0 z-0 pointer-events-none">
        <PixelBackground />
        {/* <MorePixelBackground /> */}
      </div>
    </div>
  );
}


