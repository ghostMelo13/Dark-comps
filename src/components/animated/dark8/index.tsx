//  ---- Huly CTA Button ----
"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useRef, useState, type PointerEvent } from "react";

export default function DarkComponent7() {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [xOff, setXOff] = useState(0);
  // Create motion values for cursor position
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Create spring values for smooth animation
  const springX = useSpring(0, {
    stiffness: 750,
    damping: 45,
    bounce: 0,
  });

  function pointerMove(e: PointerEvent<HTMLButtonElement>) {
    const bounds = buttonRef?.current?.getBoundingClientRect();
    // console.log("e", e.clientX, e.clientY);
    // console.log("bounds-", bounds.left, bounds.top);
    // console.log("ref-", bounds);
    if (bounds) {
      const mouseX = e.clientX - bounds.left;
      const mouseY = e.clientY - bounds.top;

      // Update motion values
      x.set(mouseX);
      y.set(mouseY);
      springX.set(e.clientX - bounds.left - 20);
      setXOff(e.clientX - bounds.left);
    }
  }

  return (
    <ShowcaseContainer>
      <div className="flex flex-col">
        {xOff}
        <button
          ref={buttonRef}
          className="relative py-[8px] px-16 rounded-full bg-[#d1d1d1] overflow-hidden"
          onPointerMove={pointerMove}
        >
          <motion.div
            style={{
              x: springX,
            }}
            className="absolute z-10 -left-[5rem] flex w-[204px] items-center justify-center"
          >
            <div className="absolute top-[12px] h-[121px] w-[121px] -translate-y-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,#FFFFF5_3.5%,_#FFAA81_26.5%,#FFDA9F_37.5%,rgba(255,170,129,0.50)_49%,rgba(210,106,58,0.00)_92.5%)]"></div>
            <div className="absolute top-[12px] h-[103px] w-[204px] -translate-y-1/2 bg-[radial-gradient(43.3%_44.23%_at_50%_49.51%,_#FFFFF7_29%,_#FFFACD_48.5%,_#F4D2BF_60.71%,rgba(214,211,210,0.00)_100%)] blur-[5px]"></div>
          </motion.div>
          {/* <motion.div
            id="linear-gradient"
            className="absolute w-[60px] rounded-2xl inset-0 pointer-events-none z-5 bg-[radial-gradient(43.3%_44.23%_at_50%_49.51%,_#FFFFF7_29%,_#FFFACD_48.5%,_#F4D2BF_60.71%,rgba(214,211,210,0.00)_100%)]"
            style={{
              // background: `linear-gradient(90deg,rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 1) 20%)`,
              filter: 'blur(4px)',
              x: springX
            }}
          /> */}
          <span className="relative z-10 text-sm font-medium text-yellow-900">
            Not average button
          </span>
        </button>
      </div>
    </ShowcaseContainer>
  );
}
