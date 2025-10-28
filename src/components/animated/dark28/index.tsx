"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";

export default function Dark28() {
  const label = "Start Deploying";
  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col items-center justify-center relative">
        <div
          className="px-4 py-2 rounded-md [transform-style:preserve-3d]"
          style={{
            perspective: "1000px",
          }}
        >
          <motion.div className="[transform-style:preserve-3d] flex relative">
            {label.split("").map((char: string, idx: number) => {
              // Handle space characters to take up physical space
              if (char === " ") {
                return (
                  <motion.div
                    key={idx}
                    className="w-2" // or w-4, w-6 depending on desired spacing
                    style={{ display: "inline-block" }}
                  />
                );
              }
              return (
                // <motion.span
                //   initial={{
                //     opacity: 1,
                //   }}
                //   animate={{
                //     rotateX: 90,
                //     rotateZ: 10,
                //     filter: "blur(3px)",
                //   }}
                //   transition={{
                //     ease: "easeIn",
                //     delay: idx * 0.09,
                //   }}
                //   key={idx}
                //   className="text-3xl text-zinc-200"
                // >
                //   {char}
                // </motion.span>

                <motion.div
                  key={idx}
                  className="[transform-style:preserve-3d] relative"
                  style={{
                    perspective: "1000px",
                    // transform: 'rotateX(0deg) rotateY(3deg)'
                  }}
                  animate={{
                    rotateX: 90,
                    // filter: "blur(4px)",
                    // opacity: 0,
                  }}
                  transition={{
                    ease: "easeIn",
                    delay: idx * 0.0612,
                  }}
                >
                  <motion.div
                    animate={{
                      filter: "blur(7px)",
                      opacity: 0,
                    }}
                    transition={{
                      ease: "easeIn",
                      delay: idx * 0.0612,
                    }}
                    className="text-6xl text-zinc-300 translate-z-[7px] absolute -top-[16px] left-0"
                  >
                    {char}
                  </motion.div>
                  <motion.div
                    className="text-6xl [transform-style:preserve-3d] text-zinc-300"
                    // style={{
                    //   transform: "rotateX(-90deg)",
                    // }}
                    initial={{ filter: "blur(0px)", rotateX: -90, opacity: 0 }}
                    animate={{
                      filter: "blur(0px)",
                      opacity: 1,
                    }}
                    transition={{
                      ease: "easeIn",
                      delay: idx * 0.0612,
                    }}
                  >
                    {char}
                  </motion.div>
                </motion.div>
              );
            })}
            {/* <div className="absolute flex">
              {label.split("").map((char: string, idx: number) => (
                <motion.span
                  initial={{
                    opacity: 0,
                    rotateX: -90,
                    rotateZ: -10,
                    filter: "blur(3px)",
                  }}
                  animate={{
                    rotateX: 0,
                    rotateZ: 0,
                    filter: "blur(0px)",
                    opacity: 1,
                  }}
                  transition={{
                    ease: "easeIn",
                    delay: idx * 0.13,
                  }}
                  key={idx}
                  className="text-3xl text-amber-300"
                >
                  {char}
                </motion.span>
              ))}
            </div> */}
          </motion.div>
        </div>
      </div>
      {/* <div className="border border-cyan-800 w-full h-[25rem] flex items-center justify-center">
        <motion.div
          className="[transform-style:preserve-3d] relative border border-amber-400"
          style={{
            perspective: "1000px",
            // transform: 'rotateX(0deg) rotateY(3deg)'
          }}
          initial={{
            opacity: 1,
          }}
          animate={{
            rotateX: 90,
          }}
          transition={{
            ease: "easeIn",
            duration: 0.2,
          }}
        >
          <motion.div
            className="text-4xl text-zinc-300 translate-z-[18px] absolute -top-[22px] left-0"
            animate={{
              filter: "blur(4px)",
            }}
            transition={{ delay: 0.1 }}
          >
            S
          </motion.div>
          <div
            className="text-4xl [transform-style:preserve-3d] text-zinc-300"
            style={{
              transform: "rotateX(-90deg)",
            }}
          >
            A
          </div>
        </motion.div>
      </div> */}
    </ShowcaseContainer>
  );
}
