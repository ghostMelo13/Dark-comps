"use client";
import { cn } from "@/lib/utils";
import { useMemo, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export default function Dark15() {
  const companies = useMemo(
    () => [
      "Spotify",
      "Netflix",
      "Airbnb",
      "Google",
      "Apple",
      "Amazon",
      "Microsoft",
      "Meta",
      "Tesla",
      "Nvidia",
      "Adobe",
      "Uber",
      "Lyft",
      "Salesforce",
      "Oracle",
      "IBM",
      "Intel",
      "Samsung",
      "Sony",
      "Dell",
      "HP",
      "Cisco",
      "TikTok",
      "PayPal",
      "Block",
      "Shopify",
      "Zoom",
      "Slack",
      "Reddit",
      "Pinterest",
    ],
    []
  );
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ container: scrollRef });

  // map 0..1 progress to 0..360 degrees
  const rotateRaw = useTransform(scrollYProgress, [0, 1], [0, 360]);
  // smooth it
  // const rotate = useSpring(rotateRaw, { stiffness: 120, damping: 20, mass: 0.3 });

  return (
    <div
      className={cn(
        "w-full min-h-screen flex flex-col min-w-0 gap-8 items-center justify-center bg-zinc-950 text-zinc-200 px-4"
      )}
    >
      <div className="max-w-5xl w-full flex flex-col items-center gap-6">
        <h1 className="text-xl md:text-2xl font-medium text-zinc-300">
          Orgs
        </h1>
        <div className="w-full border border-blue-300 h-[40rem] overflow-hidden flex flex-col flex-wrap gap-3  items-center justify-center"
          style={{
            perspective: "1000px"
          }}
        >
          <div ref={scrollRef} className="relative h-full w-[18rem] overflow-y-scroll border border-green-800 no-scrollbar">
            {/* Spacer to create scroll range */}
            <div className="h-[200rem] pointer-events-none" />

            <motion.ul className="pointer-events-auto fixed inset-0 m-auto size-[16rem] [transform-style:preserve-3d] border border-rose-800"
              style={{
                // transform: `rotateY(${60}deg)`,
                rotateX: rotateRaw
              }}
            >
              {companies.map((name, i) => {
                const initial = name.charAt(0).toUpperCase();
                const angle = (360 / companies.length) * i;
                const radius = 290; // tweak to taste

                return (
                  <li key={name} className="list-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                    style={{
                      transform: `rotateX(${angle}deg) translateZ(${radius}px)`,
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      aria-label={`Company ${name}`}
                      className={cn(
                        "group inline-flex items-center gap-2 rounded-full",
                        "border border-white/10 bg-white/5 text-zinc-200",
                        "hover:border-white/20 hover:bg-white/10",
                        "px-3.5 py-2 transition-colors"
                      )}
                    // // counter-rotate so the chip faces the camera
                    // style={{ transform: `rotateX(${-angle}deg)` }}
                    >
                      <span
                        aria-hidden
                        className={cn(
                          "grid place-items-center",
                          "size-7 rounded-full",
                          "bg-zinc-800 text-zinc-100",
                          "border border-white/10"
                        )}
                      >
                        <span className="text-xs font-semibold tracking-wide">
                          {initial}
                        </span>
                      </span>
                      <span className="text-sm font-medium text-zinc-300 group-hover:text-zinc-100">
                        {name}
                      </span>
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// /react/radix-context-menu