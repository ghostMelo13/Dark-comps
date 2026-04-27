import { motion, AnimatePresence } from "motion/react";

export default function Morph() {
  return (
    <div>
      <motion.div
        layout
        transition={{
          type: "spring",
          // bounce,
        }}
        style={{ borderRadius: 32 }}
        className="mx-auto w-fit min-w-[100px] overflow-hidden rounded-full bg-black"
      >
        {/* // This is the active view which is always visible */}
        <motion.div
          // ref={activeStateWrapperRef}
          transition={{
            type: "spring",
            // bounce,
          }}
          initial={{
            scale: 0.9,
            opacity: 0,
            filter: "blur(5px)",
            originX: 0.5,
            originY: 0.5,
          }}
          animate={{
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            originX: 0.5,
            originY: 0.5,
            transition: {
              delay: 0.05,
            },
          }}
          // key={view}
        >
          {/* {content} */}
        </motion.div>
      </motion.div>

      {/* <div className="pointer-events-none absolute left-1/2 top-0 flex h-[200px] w-[300px] -translate-x-1/2 items-start justify-center">
          <AnimatePresence mode="popLayout" custom={exitTransition}>
            // This shows only when exiting
            <motion.div
              initial={{ opacity: 0 }}
              exit="exit"
              variants={variants}
              key={view}
            >
              {content}
            </motion.div>
          </AnimatePresence>
        </div> */}
    </div>
  );
}
