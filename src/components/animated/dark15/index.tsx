"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion, MotionValue, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

export default function Dark15() {

  const scrollRef = useRef(null);
  const { scrollY, scrollYProgress } = useScroll();
  const [YProgress, setYProgress] = useState(0);

  const [y, setY] = useState(0);
  const [p, setP] = useState(0);

  useMotionValueEvent(scrollY, "change", (v) => setY(v));
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(v));


  useMotionValueEvent(scrollYProgress, 'change', (current) => {
    console.log("current", current);
    // setYProgress(current)
    // setScrollYProgress(current);
  })

  return (
    <div className={cn("w-full h-screen flex flex-col min-w-0 gap-5 items-center justify-center bg-zinc-950 text-zinc-200")}>
      <div className="fixed top-2 left-2 z-50 rounded bg-black/70 px-3 py-2 text-xs">
        <div>scrollY: {Math.round(y)}</div>
        <div>scrollYProgress: {p.toFixed(3)}</div>
        {/* For container values, use cY/cP instead */}
      </div>
      <div ref={scrollRef} className="border border-zinc-700 w-[70%] h-[30rem] shrink-0 flex flex-col min-h-0 min-w-0 gap-4 overflow-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="block w-[20rem] h-[20rem] bg-zinc-700 shrink-0"></motion.div>
        <div>The interactive examples and code snippets in this article are crucial to understanding the concepts like in the last lesson, so this one is text-based as well, but there is an exercise with a video for the solution.
          Animations are used to strategically improve an experience. To some people, animations actually degrade the experience. Animations can make people feel sick or get distracted. That’s not the experience we want to build. To prevent degrading the experience, our animations need to account for people who don’t want animations.
          Most devices today allow users to convey their preference for animations.</div>
        <div>The interactive examples and code snippets in this article are crucial to understanding the concepts like in the last lesson, so this one is text-based as well, but there is an exercise with a video for the solution.
          Animations are used to strategically improve an experience. To some people, animations actually degrade the experience. Animations can make people feel sick or get distracted. That’s not the experience we want to build. To prevent degrading the experience, our animations need to account for people who don’t want animations.
          Most devices today allow users to convey their preference for animations.</div>
        <div>The interactive examples and code snippets in this article are crucial to understanding the concepts like in the last lesson, so this one is text-based as well, but there is an exercise with a video for the solution.
          Animations are used to strategically improve an experience. To some people, animations actually degrade the experience. Animations can make people feel sick or get distracted. That’s not the experience we want to build. To prevent degrading the experience, our animations need to account for people who don’t want animations.
          Most devices today allow users to convey their preference for animations.</div>
        <div>The interactive examples and code snippets in this article are crucial to understanding the concepts like in the last lesson, so this one is text-based as well, but there is an exercise with a video for the solution.
          Animations are used to strategically improve an experience. To some people, animations actually degrade the experience. Animations can make people feel sick or get distracted. That’s not the experience we want to build. To prevent degrading the experience, our animations need to account for people who don’t want animations.
          Most devices today allow users to convey their preference for animations.</div>
        <div>The interactive examples and code snippets in this article are crucial to understanding the concepts like in the last lesson, so this one is text-based as well, but there is an exercise with a video for the solution.
          Animations are used to strategically improve an experience. To some people, animations actually degrade the experience. Animations can make people feel sick or get distracted. That’s not the experience we want to build. To prevent degrading the experience, our animations need to account for people who don’t want animations.
          Most devices today allow users to convey their preference for animations.</div>
      </div>
    </div>
  );
}
