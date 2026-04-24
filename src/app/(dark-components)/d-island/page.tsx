"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { AnimatePresence, motion, transform } from "motion/react";
// import { useMemo, useRef, useState } from "react";

import { useEffect, useMemo, useState } from "react";
import { Ring } from "./ring";
import { Timer } from "./timer";

type ViewState = "default" | "phrase" | "key" | "remove";

export default function DynamicIsland() {
  const [view, setView] = useState("idle");

  const content = useMemo(() => {
    switch (view) {
      case "ring":
        return <Ring />;
      case "timer":
        return <Timer />;
      case "idle":
        return <div className="h-7" />;
    }
  }, [view]);
  return (
    <div className="relative w-full h-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-zinc-50">
      <div className="flex h-[160px] justify-center">
        <motion.div
          style={{ borderRadius: 9999 }}
          className="h-fit min-w-[100px] overflow-hidden bg-black"
          layout
        >
          {content}
        </motion.div>
      </div>
      <div className="flex justify-center gap-4">
        <button
          type="button"
          className="rounded-full w-32 h-10 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          onClick={() => setView("idle")}
        >
          Idle
        </button>
        <button
          type="button"
          className="rounded-full w-32 h-10 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          onClick={() => setView("ring")}
        >
          Ring
        </button>
        <button
          type="button"
          className="rounded-full w-32 h-10 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
          onClick={() => setView("timer")}
        >
          Timer
        </button>
      </div>
    </div>
  );
}
