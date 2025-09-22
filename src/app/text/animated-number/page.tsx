"use client"
import { motion, spring } from 'motion/react';


export default function AnimatedNumber() {
  // const checkBoxTexts = ["Wake up in delusion that you are best in your field", "Become humbled by a junior", "Now google all day how become a better skibidi dev "]
  const ZT9 = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
  const Num = "2998";
  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="w-[80%] min-h-[70%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <div className='border border-rose-500 h-16 min-w-[10rem] overflow-hidden'>
          {/* {Num.split('').map((Num, idx) => (
            <motion.span
              key={idx}
            >{Num}</motion.span>
          ))} */}
          <motion.div
            className='flex flex-col'
            initial={{ opacity: 1 }}
            animate={{ transform: 'translateY(-80%)' }}
            transition={{ ease: 'easeOut', type: "spring", duration: 1.4 }}
          >
            {ZT9.map((Num, idx) => (
              <motion.span
                className='text-6xl text-zinc-50'
                key={idx}
              >{Num}</motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  )
};