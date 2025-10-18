"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface TypewriterProps {
  texts: string[];
  speed?: number;
  pauseTime?: number;
  className?: string;
}

function Typewriter({ texts, speed = 50, pauseTime = 2000, className }: TypewriterProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const currentText = texts[currentTextIndex];

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentText.length) {
        setIsTyping(true);
        setShowCursor(true);
        const timeout = setTimeout(() => {
          setDisplayText(currentText.slice(0, displayText.length + 1));
        }, speed);
        return () => clearTimeout(timeout);
      } else {
        // Finished typing, wait before deleting
        setIsTyping(false);
        const timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseTime);
        return () => clearTimeout(timeout);
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        setIsTyping(true);
        setShowCursor(true);
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1));
        }, speed / 2); // Delete faster than typing
        return () => clearTimeout(timeout);
      } else {
        // Finished deleting, move to next text
        setIsDeleting(false);
        setIsTyping(false);
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      }
    }
  }, [displayText, currentTextIndex, isDeleting, texts, speed, pauseTime]);

  // Cursor blinking animation - only when idle (not typing or deleting)
  useEffect(() => {
    if (!isTyping) {
      const interval = setInterval(() => {
        setShowCursor((prev) => !prev);
      }, 500);
      return () => clearInterval(interval);
    } else {
      setShowCursor(true); // Keep cursor visible when typing/deleting
    }
  }, [isTyping]);

  return (
    <div
      className={cn("w-[700px] flex justify-center items-center text-center", className)}
    >
      <span className="font-mono text-lg text-center">{displayText}</span>
      <motion.span
        animate={{ opacity: showCursor ? 1 : 0 }}
        transition={{
          duration: 0.1,
          ease: "easeInOut",
        }}
        className="ml-1 w-[3px] rounded-[1px] h-6 bg-cyan-600 inline-block"
      />
    </div>
  );
}

export default function Dark21() {
  const typewriterTexts = [
    "console.log('Hello, Production!')",
    "Why debug when you can vibe?",
    "My code is like Diwali - explosive",
    "Diwali coding: when bugs sparkle",
    "Production down? Time to pray",
  ];

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex flex-col gap-8 items-center justify-center">
        <div className="text-center space-y-4">
          {/* <h2 className="text-2xl font-bold text-gray-300 mb-8">
            Smooth Typewriter Effect
          </h2> */}
          <Typewriter
            texts={typewriterTexts}
            speed={80}
            pauseTime={2500}
            className="text-white"
          />
        </div>
      </div>
    </ShowcaseContainer>
  );
}
