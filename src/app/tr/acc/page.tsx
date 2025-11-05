"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

let idCounter = 0;
type NotificationItem = { id: number; text: string };

export default function Dark36() {
  const containerRef = useRef<HTMLDivElement>(null);
  // const targetRef = useRef<HTMLDivElement | null>(null);

  // State to hold the list of notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  // Function to add a new notification
  const addNotification = () => {
    const newId = idCounter++;
    const newNotification = {
      id: newId,
      text: `Notification #${newId + 1}: Something new happened!`,
    };
    // Add the new notification to the top of the list
    setNotifications((prev) => [...prev, newNotification]);
  };

  // Function to remove a notification by its ID
  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <ShowcaseContainer>
      <div
        className="relative w-full h-full flex flex-col gap-8 items-center justify-center overflow-hidden [transform-style:preserve-3d] perspective-distant"
        ref={containerRef}
      >
        {/* Container for the notification list */}
        <ul className="absolute bottom-4 w-full max-w-sm space-y-3">
          {/* AnimatePresence handles enter/exit animations */}
          <AnimatePresence initial={false}>
            {notifications.map((notification) => (
              <Notification
                key={notification.id}
                zId={notification.id}
                onDismiss={() => removeNotification(notification.id)}
              >
                {notification.text}
              </Notification>
            ))}
          </AnimatePresence>
        </ul>

        {/* The button to add notifications */}
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={addNotification}
          className="px-4 py-2 border border-zinc-800 border-dashed hover:bg-zinc-900/90 absolute bottom-2 left-2"
        >
          Add notification +
        </motion.button>
      </div>
    </ShowcaseContainer>
  );
}

const Notification = ({
  children,
  zId,
  onDismiss,
}: {
  children: React.ReactNode;
  zId: number;
  onDismiss: () => void;
}) => {
  return (
    <motion.li
      layout // This animates layout changes (e.g., when an item is removed)
      initial={{ opacity: 0, y: 50, z: 40, scale: 0.7, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, z: 10, scale: 1, filter: "blur(0px)" }}
      exit={{
        opacity: 0,
        y: 60,
        scale: 0.6,
        filter: "blur(4px)",
        transition: { duration: 0.25 },
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      style={{
        zIndex: 2 * zId,
        translateY: 10 * zId,
      }}
      className="absolute shadow-2xl w-full max-w-sm p-4 bg-zinc-900 rounded-lg gap-3 flex flex-col items-start justify-between"
    >
      <div className="w-[80%] h-5 rounded-full bg-zinc-800/80"></div>
      <p className="text-xs text-zinc-600 ">{children}</p>
      <button
        onClick={onDismiss}
        className="absolute right-[8px] top-[15%] ml-4 p-1 rounded-full text-zinc-400 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-700"
      >
        {/* Simple 'x' icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </motion.li>
  );
};
