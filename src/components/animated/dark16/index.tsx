"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

export default function ContextMenu() {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [menuKey, setMenuKey] = useState(0);

  // Close on outside click on Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = () => setOpen(false);
    window.addEventListener("keydown", onDown);
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("click", onClick);
    };
  }, [open]);

  return (
    <ShowcaseContainer>
      <div
        className={cn(
          "relative w-[30rem] min-h-[240px] flex items-center justify-center rounded-md border border-slate-800 bg-zinc-950 text-zinc-200"
        )}
        onContextMenu={(e) => {
          e.preventDefault();
          const rect = (
            e.currentTarget as HTMLDivElement
          ).getBoundingClientRect();
          setPos({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
          });
          setMenuKey((k) => k + 1);
          setOpen(true);
        }}
      >
        Right-click here
        <AnimatePresence>
          {open && (
            <motion.div
              key={menuKey}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 30,
                mass: 0.6,
              }}
              className="absolute z-10 w-56 rounded-md border border-zinc-800 bg-zinc-900/50 p-2 shadow-2xl backdrop-blur-sm"
              style={{
                left: pos.x,
                top: pos.y,
                transformOrigin: "top left",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="w-full text-left flex justify-between rounded px-2 py-1 hover:bg-zinc-800">
                <div>Back</div> <div className="RightSlot">⌘+[</div>
              </button>
              <button className="w-full text-left flex justify-between rounded px-2 py-1 hover:bg-zinc-800">
                <div>Forward</div>{" "}
                <div className="RightSlot">⌘+]</div>
              </button>
              <button className="w-full text-left flex justify-between rounded px-2 py-1 hover:bg-zinc-800">
                <div>Reload</div> <div className="RightSlot">⌘+R</div>
              </button>
              <hr className="my-1 border-zinc-800" />
              <button className="w-full text-left flex justify-between rounded px-2 py-1 hover:bg-zinc-800">
                <div>Show Bookmarks</div>{" "}
                <div className="RightSlot">⌘+B</div>
              </button>
              <button className="w-full text-left flex justify-between rounded px-2 py-1 hover:bg-zinc-800">
                <div>Show Full URLs</div>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ShowcaseContainer>
  );
}
