// --- Tubelight accordion ---
"use client";
import { cn } from "@/lib/utils";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useMotionValue,
  useAnimate,
} from "motion/react";
import { useMemo, useState } from "react";

const randomRotation = () => Math.floor(Math.random() * 21) - 10;

const cardData = [
  {
    id: 1,
    color: "#64748b",
    rotation: randomRotation(),
    image:
      "https://images.unsplash.com/photo-1762172619623-507e76f3d3a3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170", // swap these with your assets
    orient: "landscape",
    dimentions: "w-72 h-60",
  },
  {
    id: 2,
    color: "#57534e",
    rotation: randomRotation(),
    image:
      "https://images.unsplash.com/photo-1762123884534-493cea2b4b5f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    orient: "potrait",
    dimentions: "w-56 h-72",
  },
  {
    id: 3,
    color: "#6b7280",
    rotation: randomRotation(),
    image:
      "https://images.unsplash.com/photo-1751420195738-239002789547?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    orient: "potrait",
    dimentions: "w-56 h-72",
  },
  {
    id: 4,
    color: "#71717a",
    rotation: randomRotation(),
    image:
      "https://images.unsplash.com/photo-1753847726685-6af24062aa9e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=880",
    orient: "potrait",
    dimentions: "w-56 h-72",
  },
  {
    id: 5,
    color: "#78716c",
    rotation: randomRotation(),
    image:
      "https://images.unsplash.com/photo-1761440567736-1bef26a5afff?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764",
    orient: "potrait",
    dimentions: "w-56 h-72",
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

  const handleDragEnd = (index: number) => async (event: any, info: any) => {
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
          scale: 0.3,
          x: 0,
          z: -10,
          // scale: 0.6, // Scale for index 0
        },
        {
          type: "spring",
          stiffness: 300,
          damping: 30,
          duration: 0.2,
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
          bounce: 0,
          duration: 0.15,
        }
      );

      // 4. Update state to reorder cards
      setCards((prev) => {
        const newCards = [...prev];
        const [topCard] = newCards.splice(newCards.length - 1, 1);
        return [topCard, ...newCards];
      });

      // 5. Reset stack pop
      // await animate(
      //   scope.current,
      //   { scale: 1 },
      //   {
      //     type: "spring",
      //     stiffness: 300,
      //     damping: 20,
      //   }
      // );
    } else {
      // --- Not swiped far enough: Snap back to center ---
      const topCard = cards[cards.length - 1];
      await animate(
        `[data-card-id="${topCard.id}"]`,
        { x: 0 },
        { type: "spring", stiffness: 400, damping: 30 }
      );
    }
  };

  return (
    <div className="min-h-screen bg-black flex justify-center items-center">
      <div className="w-[60%] min-h-[30rem] border border-zinc-800 rounded-xl flex flex-col items-center justify-center text-zinc-100">
        {/* border-b border-[#313335] */}

        <div
          className={cn(
            "w-full min-h-[500px] h-full flex items-center justify-center bg-zinc-50 relative rounded-xl"
          )}
          style={{ perspective: "1000px" }} // Added for 3D effect
        >
          {/* This motion.div will wrap our stack and control the "pop" animation
           */}
          <motion.div
            ref={scope}
            className="relative w-64 h-60 select-none" // Define the size of our stack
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
                  className={cn(
                    "absolute rounded-xl flex items-center justify-center text-2xl font-bold text-white shadow-xl",
                    card.dimentions,
                    card.orient === "landscape" && "-left-8 top-6",
                    index === cards.length - 1
                      ? "pointer-events-auto"
                      : "pointer-events-none"
                  )}
                  style={{
                    backgroundColor: card.color, // Use the color from our data
                    transformOrigin: "bottom", // Rotate from the bottom
                    zIndex: index + 1,
                    pointerEvents: isTopCard ? "auto" : "none",
                    cursor: isTopCard ? "grab" : "default",
                  }}
                  // Animate prop handles the initial layout and re-ordering
                  animate={{
                    // translateY: -index * 6, // Move each card up
                    scale: 1 - (cards.length - 1 - index) * 0.05, // Scale each card down
                    rotate: card.rotation,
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
                    dragConstraints: { left: -400, right: 300 },
                    whileTap: { cursor: "grabbing" },
                    dragElastic: 0.2,
                    onDragEnd: handleDragEnd(index),
                    // We will add onDragEnd in the next step
                  })}
                >
                  {card.orient === "landscape" ? (
                    <img
                      src={card.image}
                      alt={`Card ${card.id} landscape`}
                      className="h-full w-full object-cover rounded-lg pointer-events-none"
                    />
                  ) : (
                    <img
                      src={card.image}
                      alt={`Card ${card.id} portrait`}
                      className="h-full w-full object-cover rounded-lg pointer-events-none"
                    />
                  )}
                  {/* {`Card ${card.id}`} */}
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
