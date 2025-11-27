
"use client";

import { useEffect, useState } from "react";
import { motion } from 'motion/react';


export default function RotatingGradientButton() {
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setRotation(scrollY % 360); // Rotate within 360 degrees
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-black h-[200vh]">

      <div className="w-fit relative rounded-full group">
        <motion.button
          className="relative px-6 py-3 w-[284px] h-10 text-white rounded-full overflow-hidden border-none group-hover:blur-sm transition duration-200 ease-out"
          style={{
            background: `conic-gradient(from ${rotation}deg, #ff0000, #00ffcc, #6a0dad, #ff0000)`,
          }}
        >
          {/* add a blur on the conic gradient when hovered ref: https://oodos.life/ */}
        </motion.button>
        <div className="bg-black inset-[1px] absolute rounded-full flex items-center justify-center">
          <div>Apply for early membership</div>
        </div>
      </div>
    </div>
  );
}


