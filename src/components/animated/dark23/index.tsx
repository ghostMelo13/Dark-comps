"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { Edit2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function HoldToDelete() {
  const [deleteStepper, setDeleteStepper] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const holdTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Handle hold timer logic
  useEffect(() => {
    if (isHolding && !isDone) {
      holdTimerRef.current = setTimeout(() => {
        setIsDone(true);
        setIsHolding(false);
      }, 2000); // 2 seconds
    } else if (!isHolding) {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    }
  }, [isHolding, isDone]);

  // Reset states when dialog closes
  const handleCloseDialog = () => {
    setDeleteStepper(false);
    setIsHolding(false);
    setIsDone(false);
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  return (
    <div className="min-h-screen relative h-screen bg-black flex justify-center items-center">
      {deleteStepper && (
        <div className="inset-0 z-40 absolute w-full h-full bg-[#141111]/30 backdrop-blur-sm text-white flex items-center justify-center">
          {/* Dialog box */}
          <div className="relative p-6 min-w-[20rem] max-w-[40rem] flex flex-col bg-[#111111] border border-dashed border-[#2C2C2C]">
            <div className="absolute -top-[1px] -left-[1px] w-[10px] h-[10px] border-t border-l border-zinc-500 z-10" />
            <div className="absolute -top-[1px] -right-[1px] w-[10px] h-[10px] border-t border-r border-zinc-500 z-10" />
            <div className="absolute -bottom-[1px] -right-[1px] w-[10px] h-[10px] border-b border-r border-zinc-500 z-10" />
            <div className="absolute -bottom-[1px] -left-[1px] w-[10px] h-[10px] border-b border-l border-zinc-500 z-10" />
            <div className="absolute top-[10px] right-[10px]" onClick={handleCloseDialog}>
              <XIcon />
            </div>
            {!isDone ? (
              <>
                <h2 className="text-white text-base font-medium">
                  Are you sure you want to delete this account ?
                </h2>
                <div className="text-[#797979] text-sm mt-1">
                  This action is irreversible. Hold to confirm. Your account and all
                  associated data will be permanently erased from our systems.
                </div>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="text-center"
              >
                <h2 className="text-red-400 text-lg font-medium mb-2">Profile Deleted</h2>
                <div className="text-[#797979] text-sm">
                  Your account has been permanently deleted from our systems.
                </div>
              </motion.div>
            )}
            {!isDone && (
              <div
                className="w-full h-24 border border-dashed border-[#2B2B2B] mt-4 flex items-center justify-center relative overflow-hidden cursor-pointer"
                onMouseDown={() => {
                  // console.log("down");
                  setIsHolding(true);
                }}
                onMouseUp={() => setIsHolding(false)}
                onMouseLeave={() => setIsHolding(false)}
              >
                {/* Dark translucent red loading overlay */}
                <motion.div
                  className="absolute inset-0 bg-red-900/30 z-10"
                  initial={{ clipPath: "inset(0px 100% 0px 0px)" }}
                  animate={{
                    clipPath: isHolding
                      ? "inset(0px 0% 0px 0px)"
                      : "inset(0px 100% 0px 0px)",
                  }}
                  transition={{
                    duration: isHolding ? 2 : 0.3,
                    ease: "easeInOut",
                    repeat: 0,
                    repeatType: "reverse",
                  }}
                />

                <div className="flex items-center gap-1 relative z-0">
                  <CustomTrashIcon />
                  <span className="font-normal text-sm text-[#626262]">
                    Hold to delete
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      <div className="relative w-[70%] h-[80%] border border-zinc-700 text-white border-dashed flex flex-col items-center justify-center">
        <div className={cn("w-full h-full bg-black flex items-center justify-center")}>
          {/* Main content panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative w-[600px] h-full bg-[#101010] text-white"
          >
            <div className="pl-8 pr-6 py-8 h-full flex flex-col">
              {/* Profile Title */}
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-2xl font-semibold mb-8"
              >
                Profile
              </motion.h1>

              {/* Profile Picture Row */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center justify-between py-4"
              >
                <span className="text-sm">Profile picture</span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center"></div>
              </motion.div>
              <div className="w-full h-px bg-white/20"></div>

              {/* Email Row */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center justify-between py-4"
              >
                <span className="text-sm">Email</span>
                <div className="flex items-center gap-3">
                  <span className="text-sm">itworksout@gmail.com</span>
                  <button className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center hover:bg-gray-200 transition-colors">
                    <Edit2 className="w-3 h-3 text-gray-600" />
                  </button>
                </div>
              </motion.div>
              <div className="w-full h-px bg-white/20"></div>

              {/* Full Name Row */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex items-center justify-between py-4"
              >
                <span className="text-sm">Full name</span>
                <div className="px-3 py-1 border border-[#383838] pr-[5rem] rounded-md">
                  <span className="text-sm">Amar Melo</span>
                </div>
              </motion.div>
              <div className="w-full h-px bg-white/20"></div>

              <div className="mt-auto mb-2 text-[#642020]">Danger zone</div>
              {/* Delete Account Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="border-2 border-dashed border-zinc-800 pt-4 pl-4 pb-4 pr-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white">Email</span>
                  <button
                    onClick={() => setDeleteStepper((prev) => !prev)}
                    className="text-sm text-[#FF8683] hover:bg-[#371313] px-6 py-2 transition-colors"
                  >
                    Delete account
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

const CustomTrashIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V9C18 7.9 17.1 7 16 7H8C6.9 7 6 7.9 6 9V19ZM18 4H15.5L14.79 3.29C14.61 3.11 14.35 3 14.09 3H9.91C9.65 3 9.39 3.11 9.21 3.29L8.5 4H6C5.45 4 5 4.45 5 5C5 5.55 5.45 6 6 6H18C18.55 6 19 5.55 19 5C19 4.45 18.55 4 18 4Z"
      fill="#434343"
    />
  </svg>
);

const XIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="hover:stroke-{#ADADAD]/40"
  >
    <path
      d="M15 15L3 3M15 3L3 15"
      stroke="#ADADAD"
      strokeWidth="2"
      strokeLinecap="round"
      className="hover:stroke-{#ADADAD]/40"
    />
  </svg>
);
