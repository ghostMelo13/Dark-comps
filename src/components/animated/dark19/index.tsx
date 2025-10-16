"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

export default function BrightnessSliderIOS() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Draggable distance (px) available inside the container
  const [max, setMax] = useState(0);
  // const [deb, setDeb] = useState(0);

  // Virtual handle Y position (0 = top, max = bottom)
  const y = useSpring(0, { stiffness: 750, damping: 45, bounce: 0 });

  // Derived 0..1 progress (1 = full/white, 0 = empty)
  const progress = useTransform(y, (v) => {
    return max ? 1 - v / max : 0;
  });

  // Measure on mount and resize to get correct drag range
  useEffect(() => {
    const measure = () => {
      const ch = containerRef.current?.clientHeight ?? 0;
      const nextMax = Math.max(0, ch - 1); // minus 1px to avoid rounding overflow
      setMax(nextMax);

      // Set default position (middle) and clamp within the new bounds
      const current = y.get();
      if (current === 0) {
        y.set(Math.round(nextMax * 0.5));
      } else {
        y.set(Math.min(nextMax, Math.max(0, current)));
      }
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [y]);

  // Scrub anywhere inside the container
  const isDraggingRef = useRef(false);
  const updateFromEvent = (e: React.PointerEvent<HTMLDivElement>) => {
    const bounds = containerRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const relativeY = e.clientY - bounds.top; // 0 at top
    const clamped = Math.min(max, Math.max(0, relativeY));
    // setDeb(1 - clamped / bounds.height);
    y.set(clamped);
  };

  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex items-center justify-center">
        {/* {max} -- {deb} */}
        <div
          ref={containerRef}
          className="relative w-20 h-[18rem] rounded-[2rem] bg-zinc-700/60 ring-1 ring-zinc-800 overflow-hidden select-none"
          onPointerDown={(e) => {
            isDraggingRef.current = true;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateFromEvent(e);
          }}
          onPointerMove={(e) => {
            if (!isDraggingRef.current) return;
            updateFromEvent(e);
          }}
          onPointerUp={() => {
            isDraggingRef.current = false;
          }}
          onPointerCancel={() => {
            isDraggingRef.current = false;
          }}
          onPointerLeave={() => {
            isDraggingRef.current = false;
          }}
        >
          {/* White fill that grows from the bottom */}
          <motion.div
            className="absolute inset-0 bg-white"
            style={{ scaleY: progress, originY: 1 }}
          />

          {/* Sun icon near the bottom, stays visible above fill */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-zinc-900">
            <svg
              width="40"
              height="40"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 31.6666C20.4082 31.6666 20.8023 31.8165 21.1073 32.0878C21.4124 32.359 21.6073 32.7328 21.655 33.1383L21.6667 33.3333V34.9999C21.6662 35.4247 21.5036 35.8333 21.2119 36.1422C20.9203 36.4511 20.5218 36.637 20.0977 36.6619C19.6736 36.6868 19.2561 36.5488 18.9303 36.2761C18.6045 36.0035 18.3952 35.6167 18.345 35.1949L18.3334 34.9999V33.3333C18.3334 32.8912 18.509 32.4673 18.8215 32.1547C19.1341 31.8422 19.558 31.6666 20 31.6666ZM30.5217 28.1833L30.6784 28.3216L31.845 29.4883C32.1439 29.7882 32.3175 30.1906 32.3304 30.6139C32.3433 31.0371 32.1947 31.4494 31.9146 31.767C31.6346 32.0847 31.2441 32.2838 30.8226 32.3239C30.401 32.3641 29.98 32.2423 29.645 31.9833L29.4884 31.8449L28.3217 30.6783C28.0341 30.3911 27.8613 30.0088 27.8358 29.6033C27.8103 29.1977 27.9339 28.7967 28.1833 28.4759C28.4327 28.155 28.7907 27.9363 29.19 27.861C29.5894 27.7856 30.0025 27.8587 30.3517 28.0666L30.5217 28.1833ZM11.6784 28.3216C11.9653 28.6086 12.1377 28.9904 12.1632 29.3955C12.1886 29.8005 12.0654 30.2009 11.8167 30.5216L11.6784 30.6783L10.5117 31.8449C10.2118 32.1438 9.8093 32.3174 9.38605 32.3303C8.9628 32.3432 8.5505 32.1946 8.23289 31.9145C7.91529 31.6344 7.71618 31.244 7.67603 30.8225C7.63587 30.4009 7.75767 29.9799 8.01669 29.6449L8.15503 29.4883L9.32169 28.3216C9.63424 28.0091 10.0581 27.8336 10.5 27.8336C10.942 27.8336 11.3658 28.0091 11.6784 28.3216ZM6.66669 18.3333C7.09149 18.3337 7.50008 18.4964 7.80897 18.788C8.11787 19.0796 8.30375 19.4782 8.32864 19.9022C8.35354 20.3263 8.21557 20.7439 7.94292 21.0696C7.67027 21.3954 7.28352 21.6047 6.86169 21.6549L6.66669 21.6666H5.00003C4.57523 21.6661 4.16664 21.5035 3.85774 21.2118C3.54885 20.9202 3.36297 20.5217 3.33807 20.0976C3.31318 19.6735 3.45115 19.256 3.7238 18.9302C3.99645 18.6044 4.3832 18.3951 4.80503 18.3449L5.00003 18.3333H6.66669ZM35 18.3333C35.4248 18.3337 35.8334 18.4964 36.1423 18.788C36.4512 19.0796 36.6371 19.4782 36.662 19.9022C36.6869 20.3263 36.5489 20.7439 36.2763 21.0696C36.0036 21.3954 35.6169 21.6047 35.195 21.6549L35 21.6666H33.3334C32.9086 21.6661 32.5 21.5035 32.1911 21.2118C31.8822 20.9202 31.6963 20.5217 31.6714 20.0976C31.6465 19.6735 31.7845 19.256 32.0571 18.9302C32.3298 18.6044 32.7165 18.3951 33.1384 18.3449L33.3334 18.3333H35ZM10.355 8.01659L10.5117 8.15492L11.6784 9.32159C11.9773 9.62151 12.1508 10.024 12.1637 10.4472C12.1767 10.8705 12.028 11.2828 11.7479 11.6004C11.4679 11.918 11.0774 12.1171 10.6559 12.1572C10.2344 12.1974 9.81334 12.0756 9.47836 11.8166L9.32169 11.6783L8.15503 10.5116C7.86851 10.2244 7.69658 9.84254 7.67147 9.43764C7.64636 9.03274 7.76979 8.63258 8.01863 8.31218C8.26747 7.99177 8.62462 7.77313 9.02314 7.69724C9.42166 7.62134 9.83418 7.69341 10.1834 7.89992L10.355 8.01659ZM31.845 8.15492C32.132 8.44191 32.3044 8.82374 32.3298 9.22878C32.3553 9.63383 32.2321 10.0342 31.9834 10.3549L31.845 10.5116L30.6784 11.6783C30.3784 11.9772 29.976 12.1507 29.5527 12.1636C29.1295 12.1766 28.7172 12.0279 28.3996 11.7478C28.0819 11.4678 27.8828 11.0773 27.8427 10.6558C27.8025 10.2343 27.9243 9.81324 28.1834 9.47825L28.3217 9.32159L29.4884 8.15492C29.8009 7.84247 30.2247 7.66694 30.6667 7.66694C31.1086 7.66694 31.5325 7.84247 31.845 8.15492ZM20 3.33325C20.4082 3.33331 20.8023 3.48318 21.1073 3.75444C21.4124 4.02571 21.6073 4.3995 21.655 4.80492L21.6667 4.99992V6.66659C21.6662 7.09138 21.5036 7.49997 21.2119 7.80887C20.9203 8.11776 20.5218 8.30364 20.0977 8.32854C19.6736 8.35343 19.2561 8.21546 18.9303 7.94281C18.6045 7.67016 18.3952 7.28341 18.345 6.86159L18.3334 6.66659V4.99992C18.3334 4.55789 18.509 4.13397 18.8215 3.82141C19.1341 3.50885 19.558 3.33325 20 3.33325ZM20 11.6666C21.6328 11.6665 23.2297 12.1461 24.5922 13.0458C25.9548 13.9454 27.0231 15.2256 27.6643 16.7272C28.3055 18.2288 28.4915 19.8857 28.1992 21.4921C27.9068 23.0985 27.1489 24.5836 26.0197 25.763C24.8905 26.9424 23.4398 27.7641 21.8476 28.126C20.2554 28.4879 18.592 28.3741 17.0639 27.7987C15.5359 27.2233 14.2105 26.2117 13.2525 24.8895C12.2944 23.5673 11.7459 21.9928 11.675 20.3616L11.6667 19.9999L11.675 19.6383C11.7682 17.4928 12.686 15.4662 14.2371 13.981C15.7881 12.4958 17.8526 11.6667 20 11.6666Z"
                fill="#101417"
              />
            </svg>
          </div>
        </div>
      </div>
    </ShowcaseContainer>
  );
}

// Take ref and build it slowly -- https://examples.motion.dev/react/swipe-actions
