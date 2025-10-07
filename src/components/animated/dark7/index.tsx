"use client";

import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion } from "motion/react";

export default function DarkComponent7() {
  const ZT9 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const Num = "25342940388";
  return (
    <ShowcaseContainer>
      <div className=" h-16 min-w-[10rem] overflow-hidden">
        {/* {Num.split('').map((Num, idx) => (
            <motion.span
              key={idx}
            >{Num}</motion.span>
          ))} */}
        {/* <motion.div
          className='flex flex-col'
          initial={{ opacity: 1 }}
          animate={{ transform: 'translateY(-50%)' }}
          transition={{ ease: 'easeOut', type: "spring", duration: 1.4 }}
        >
          {ZT9.map((Num, idx) => (
            <motion.span
              className='text-6xl text-zinc-50'
              key={idx}
            >{Num}</motion.span>
          ))}
        </motion.div> */}

        <div className="flex gap-1 text-6xl">
          {Num.split("").map((n, idx) => (
            <motion.div
              className="flex flex-col"
              key={idx}
              initial={{
                opacity: 0,
                filter: "blur(6px)",
                transform:
                  idx % 2 === 0
                    ? "translateY(0%)"
                    : "translateY(-90%)",
              }}
              animate={{
                opacity: 1,
                filter: "blur(0px)",
                transform:
                  idx % 2 === 0
                    ? `translateY(-${Number(n) * 10}%)`
                    : `translateY(${-90 + (9 - Number(n)) * 10}%)`,
              }}
              transition={{
                ease: "easeOut",
                type: "spring",
                stiffness: 80,
                mass: 0.6,
                damping: 29,
                duration: 1.1,
              }}
            >
              {ZT9.map((Num, idx) => (
                <motion.span
                  className="text-6xl text-zinc-50"
                  key={idx}
                >
                  {Num}
                </motion.span>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </ShowcaseContainer>
  );
}
