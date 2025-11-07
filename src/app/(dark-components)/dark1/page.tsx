// --- Tubelight accordion ---
"use client";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence, useAnimationControls, useMotionValue, useAnimate } from "motion/react";
import { useMemo, useState } from "react";

const randomRotation = () => Math.floor(Math.random() * 31) - 15;

const cardData = [
  {
    id: 1,
    color: "#64748b",
    rotation: randomRotation(),
    image: "/images/card-1.jpg", // swap these with your assets
  },
  {
    id: 2,
    color: "#57534e",
    rotation: randomRotation(),
    image: "/images/card-2.jpg",
  },
  {
    id: 3,
    color: "#6b7280",
    rotation: randomRotation(),
    image: "/images/card-3.jpg",
  },
  {
    id: 4,
    color: "#71717a",
    rotation: randomRotation(),
    image: "/images/card-4.jpg",
  },
  {
    id: 5,
    color: "#78716c",
    rotation: randomRotation(),
    image: "/images/card-5.jpg",
  },
];

export default function Labs() {
  const [open, setOpen] = useState(false);
  const [cards, setCards] = useState(cardData);
  const controls = useAnimationControls();
  const [scope, animate] = useAnimate();
  // const [scope, animate] = useAnimate();
  // const tubelightControls = useAnimation();
  // const tubelightGlowControls = useAnimation();
  // const text = useAnimation();
  // const x = useMotionValue(0);

  const handleDragEnd = async (event: any, info: any) => {
    console.log("event", event);
    console.log("info", info);
    const swipeThreshold = 100;

    if (Math.abs(info.offset.x) > swipeThreshold) {
      // --- Swipe detected: Send card to back ---
      const swipedCard = cards[cards.length - 1];
      const direction = info.offset.x > 0 ? 300 : -300;

      // 1. Pop the stack forward
      // await animate(scope.current, { scale: 1.05 }, {
      //   type: "spring",
      //   stiffness: 300,
      //   damping: 20
      // });

      // 2. Animate the swiped card off screen
      // await animate(
      //   `[data-card-id="${swipedCard.id}"]`,
      //   { x: direction, z: 0 },
      //   { duration: 0.3 }
      // );

      // 3. Animate the card to its new position at the back
      await animate(
        `[data-card-id="${swipedCard.id}"]`,
        {
          x: 0,
          z: -10,
          scale: 0.6, // Scale for index 0
        },
        {
          type: "spring",
          stiffness: 300,
          damping: 30,
        }
      );
      animate(
        `[data-card-id="${swipedCard.id}"]`,
        {
          x: 0,
          z: 0,
        },
        {
          type: "spring",
          stiffness: 300,
          damping: 30,
          bounce: 0
        }
      )

      // 4. Update state to reorder cards
      setCards((prev) => {
        const newCards = [...prev];
        const [topCard] = newCards.splice(newCards.length - 1, 1);
        return [topCard, ...newCards];
      });

      // 5. Reset stack pop
      await animate(scope.current, { scale: 1 }, {
        type: "spring",
        stiffness: 300,
        damping: 20,
      });

    } else {
      // --- Not swiped far enough: Snap back to center ---
      const topCard = cards[cards.length - 1];
      await animate(
        `[data-card-id="${topCard.id}"]`,
        { x: 0 },
        { type: "spring", stiffness: 400, damping: 30 }
      );
    }
  }


  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="w-[60%] min-h-[30rem] border border-zinc-800 rounded-xl flex flex-col items-center justify-center text-zinc-100">
        {/* border-b border-[#313335] */}

        <div
          className={cn(
            "w-full min-h-[400px] flex items-center justify-center bg-zinc-950 relative"
          )}
          style={{ perspective: "1000px" }} // Added for 3D effect
        >
          {/* This motion.div will wrap our stack and control the "pop" animation
          */}
          <motion.div
            ref={scope}
            className="relative w-64 h-60" // Define the size of our stack
            // animate={controls} // Connect the controls
            style={{ transformStyle: "preserve-3d" }} // Required for 3D transforms
          >
            {/* We will map over 'cards' here in the next step */}
            {cards.map((card, index) => {
              // We only want the top card to be draggable
              const isTopCard = index === cards.length - 1;

              return (
                <motion.div
                  key={card.id}
                  data-card-id={card.id}
                  className="absolute w-full h-full rounded-xl p-4 flex items-center justify-center text-2xl font-bold text-white shadow-xl"
                  style={{
                    backgroundColor: card.color, // Use the color from our data
                    transformOrigin: "bottom", // Rotate from the bottom
                    zIndex: index + 1,
                    pointerEvents: isTopCard ? "auto" : "none",
                    cursor: isTopCard ? "grab" : "default"
                  }}
                  // Animate prop handles the initial layout and re-ordering
                  animate={{
                    translateY: -index * 6, // Move each card up
                    scale: 1 - index * 0.05, // Scale each card down
                    rotate: card.rotation
                    // rotateX: "10deg", // Apply the 3D tilt
                  }}
                  // This transition will apply to all layout changes
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 30,
                  }}
                  {...(isTopCard && {
                    drag: "x",
                    dragConstraints: { left: -300, right: 300 },
                    whileTap: { cursor: "grabbing" },
                    dragElastic: 0.2,
                    onDragEnd: handleDragEnd,
                    // We will add onDragEnd in the next step
                  })}
                >
                  {`Card ${card.id}`}
                  {/* <img
                    src={card.image}
                    alt={`Card ${card.id}`}
                    className="h-full w-full object-cover"
                    style={{ backgroundColor: card.color }}
                  /> */}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

