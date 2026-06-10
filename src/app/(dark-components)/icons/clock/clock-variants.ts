import { easeInOut } from "motion/react";
const REPEAT_DELAY = 2;
const CLOCK_CENTER = "76.3174px 69.5132px";

const bellsVariants = {
  initial: {
    rotate: 0,
    transformOrigin: CLOCK_CENTER,
  },
  idle: {
    rotate: [0, -10, 10, 0],
    transition: {
      duration: 1,
      ease: easeInOut,
      repeat: Infinity,
      repeatType: "loop",
      repeatDelay: REPEAT_DELAY,
      delay: REPEAT_DELAY,
    },
  },
};

export { bellsVariants };