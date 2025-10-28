"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

const skeleton = {

}

export default function Dark22() {
  const [currentStep, setCurrentStep] = useState(0);

  const content = useMemo(() => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-violet-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Home</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">This is your home tab, where you can see all your recent activity</div>

              <div className="flex flex-col gap-2">
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 256 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 192 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 85 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 264 }} />
              </div>
            </div>
          </>
        );
      case 1:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-cyan-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">DMs</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">This is your DMs tab, where you can see all your recent DMs</div>

              <div className="flex flex-col gap-2">
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 256 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 192 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 85 }} />
              </div>
            </div>
          </>
        );
      case 2:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-lime-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Projects</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">This is your home tab, where you can see all your recent activity</div>

              <div className="flex flex-col gap-2">
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 256 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 85 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 264 }} />
              </div>
            </div>
          </>
        );
      case 3:
        return (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex gap-3 items-center">
                <div className="w-5 h-5 bg-rose-800 rounded-full" />
                <div className="text-xl font-medium text-zinc-200">Contact</div>
              </div>
              <div className="text-normal font-normal text-zinc-600 mt-2">This is your home tab, where you can see all your recent activity</div>

              <div className="flex flex-col gap-2">
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 256 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 85 }} />
                <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 264 }} />
              </div>
            </div>
          </>
        );
    }
  }, [currentStep]);


  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">

        <div className="min-h-[19rem] w-[20rem] rounded-xl border border-zinc-800 p-4">
          <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
              <div className="w-5 h-5 bg-rose-800 rounded-full" />
              <div className="text-xl font-medium text-zinc-200">Home</div>
            </div>
            <div className="text-normal font-normal text-zinc-600 mt-2">This is your home tab, where you can see all your recent activity</div>

            <div className="flex flex-col gap-2">
              <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 256 }} />
              <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 192 }} />
              <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 85 }} />
              <div className="skeleton bg-zinc-800 h-2 rounded-full animate-pulse" style={{ width: 264 }} />
            </div>
          </div>

        </div>

        <div className="flex gap-3 border border-zinc-800 rounded-xl cursor-pointer">
          <div className="pl-1 pt-1 pb-1" >
            <button className="relative p-2 w-full flex items-center justify-center text-base rounded-lg text-white">
              <span className="z-1">Home</span>
              <span className="absolute w-full h-full bg-pink-700 rounded-lg"></span>
            </button>
          </div>
          <div className="p-1">
            <button className="p-2 w-full flex items-center justify-center text-base rounded-lg text-white">
              <span>DMs</span>
            </button>
          </div>
          <div className="p-1">
            <button className="p-2 w-full flex items-center justify-center text-base rounded-lg text-white">
              <span>Projects</span>
            </button>
          </div>
          <div className="pr-1 pt-1 pb-1">
            <button className="p-2 w-full flex items-center justify-center text-base rounded-lg text-white">
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}
