"use client";
import { cn } from "@/lib/utils";

export default function Disco() {


  return (
    <div className="min-h-screen bg-zinc-900 flex flex-col gap-3 justify-center items-center">
      <div className="flex flex-col items-center gap-4">
        <div className="text-zinc-300">Grid lines</div>

        {/* mask-t-from-50% */}
        <div className="size-80 bg-[repeating-linear-gradient(to_bottom,rgb(255_255_255/0.18)_0,rgb(255_255_255/0.18)_1px,transparent_1px,transparent_0.6rem)] mask-b-from-20% mask-b-to-100% ">

        </div>

      </div>
    </div>
  );
}
