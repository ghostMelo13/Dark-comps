"use client";

import { useState } from "react";
import { motion, AnimatePresence, useAnimate } from "motion/react";

export default function GooeyMan() {
  const [scope, animate] = useAnimate();
  const [contentScope, contentAnimate] = useAnimate();
  const [opened, setOpened] = useState(false);

  const itemVariants = {
    open: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
    closed: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
      },
    },
  };
  async function openFeedbackPopover() {
    if (opened) {
      await contentAnimate(
        contentScope.current,
        { opacity: 0, filter: "blur(4px)" },
        { duration: 0.2 }
      );
      await animate(
        scope.current,
        {
          translateY: "130px",
          translateX: "90px",
          scale: 0,
          opacity: 0,
        },
        { duration: 0.5 }
      );
      setOpened(false);
      return;
    }
    await animate(
      scope.current,
      {
        opacity: 1,
        scale: 0.14,
        translateY: "60px",
        //   translateX: "0px",
      },
      {
        duration: 0.2,
        ease: "easeOut",
        type: "spring",
        damping: 85,
        stiffness: 750,
        bounce: 0,
      }
    );
    await animate(
      scope.current,
      {
        opacity: 1,
        scale: 1,
        translateY: "-89px",
        translateX: "0px",
      },
      {
        duration: 0.2,
        ease: "easeIn",
        type: "spring",
        damping: 45,
        stiffness: 350,
        bounce: 0,
      }
    );
    await contentAnimate(
      contentScope.current,
      { opacity: 1, filter: "blur(0px)" },
      { duration: 0.2 }
    );
    setOpened(true);
  }

  return (
    <div className=" w-full min-h-screen flex flex-col justify-center items-center">
      <div className="flex gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          style={{ overflow: "visible" }}
          className=""
        >
          <defs>
            <filter id="goo">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="10"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                result="goo"
              />
              {/* <feBlend in="SourceGraphic" in2="goo" /> */}
              <feComposite
                in="SourceGraphic"
                in2="goo"
                operator="atop"
              />
            </filter>
          </defs>
          <foreignObject
            width="100%"
            height="100%"
            filter="url(#goo)"
            style={{ overflow: "visible" }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <motion.div
                onClick={openFeedbackPopover}
                className="w-15 h-15 relative rounded-full bg-zinc-900 text-white flex justify-center items-center z-10 cursor-pointer"
              >
                <ChatIcon />
                <motion.div
                  ref={scope}
                  initial={{
                    translateY: "130px",
                    translateX: "90px",
                    scale: 0,
                    opacity: 0,
                  }}
                  className="absolute right-[0%] bottom-[0%] w-[15rem] h-[20rem] bg-zinc-900 rounded-lg text-white z-1 p-4"
                >
                  <motion.div
                    ref={contentScope}
                    className="flex flex-col gap-3 w-full"
                    initial={{ opacity: 0, filter: "blur(4px)" }}
                  >
                    <div>Your email</div>
                    <input
                      name="feedback"
                      id=""
                      className="p-[6px] border border-zinc-700 rounded-md"
                    />
                    <div className="mt-4">Send feedback</div>
                    <textarea
                      name="feedback"
                      id=""
                      className="h-[100px] border border-zinc-700 rounded-md"
                    ></textarea>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          </foreignObject>
        </svg>

        {/* <div className="square w-20 h-20 rounded-full bg-blue-600 "></div> */}
      </div>
    </div>
  );
}

const ChatIcon = () => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M4 18H6V22.081L11.101 18H16C17.103 18 18 17.103 18 16V8C18 6.897 17.103 6 16 6H4C2.897 6 2 6.897 2 8V16C2 17.103 2.897 18 4 18Z"
      fill="white"
    />
    <path
      d="M20 2H8C6.897 2 6 2.897 6 4H18C19.103 4 20 4.897 20 6V14C21.103 14 22 13.103 22 12V4C22 2.897 21.103 2 20 2Z"
      fill="white"
    />
  </svg>
);
