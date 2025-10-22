"use client";
import ShowcaseContainer from "@/components/comp-showcase-container";
import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import "../../../app/globals.css";

export default function Dark24() {
  return (
    <ShowcaseContainer>
      <div className="w-full h-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="px-4 py-2 relative rounded-md flex flex-col items-center bg-zinc-900/80 border border-zinc-700/60 max-w-[25rem]"
        >
          <div className="flex flex-col gap-4 absolute left-0 top-[5rem]">
            <motion.svg
              width="155"
              height="34"
              viewBox="0 0 155 34"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M-5.96046e-06 0.499998L33.574 0.5L33.574 33.5L155 33.5"
                stroke="#484848"
              />
              <path
                d="M-5.96046e-06 0.499998L33.574 0.5L33.574 33.5L155 33.5"
                stroke="url(#paint0_linear_693_399)"
                strokeOpacity="0.8"
              />
              <motion.defs>
                <motion.linearGradient
                  id="paint0_linear_693_399"
                  initial={{
                    x1: "26%",
                    x2: "8%",
                    y1: "12%",
                    y2: "0%",
                  }}
                  animate={{
                    x1: "70%",
                    x2: ["8%", "19%", "20%", "39%", "50%", "65%", "90%"],
                    y1: "12%",
                    y2: "10%",
                  }}
                  // transition={{
                  //   duration: 2,
                  //   repeat: Infinity,
                  //   repeatType: "loop",
                  //   ease: "linear",
                  // }}

                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopOpacity="0" />
                  <stop offset="1" stopColor="white" />
                </motion.linearGradient>
              </motion.defs>
            </motion.svg>
            <M_Line />
            <B_Line />
          </div>
          <div className="p-px rounded-[15px] bg-zinc-800 relative w-fit overflow-hidden mt-16">
            <div className="p-2 rounded-[14px] bg-[#101010] w-fit z-20 relative">
              <LogoIcon />
            </div>

            <div
              className="z-10 absolute inset-0 h-full w-full [background-image:conic-gradient(at_center,transparent,var(--conic-gradient-bg)_20%,transparent_30%)] animate-spin scale-[1.4]"
              style={{ animationDuration: "3s" }}
            ></div>
            <div
              className="z-10 absolute inset-0 h-full w-full [background-image:conic-gradient(at_center,transparent,var(--conic-gradient-bg-blue)_20%,transparent_30%)] animate-spin scale-[1.4] delay-[1.5s]"
              style={{ animationDuration: "3s" }}
            ></div>
          </div>

          <div className="flex flex-col gap-1 mt-10 mb-2">
            <div className="text-base font-medium text-white">
              Showcase Your Brand & Vision
            </div>
            <div className="text-sm w-[98%] leading-[20px] font-normal text-[#C4C5C8]">
              Share your company&apos;s culture, creative process, and tools to attract
              professionals who align with your workflow and values.
            </div>
          </div>
        </motion.div>
      </div>
    </ShowcaseContainer>
  );
}

const LogoIcon = () => (
  <svg
    width="85"
    height="85"
    viewBox="0 0 85 85"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#filter0_d_692_388)">
      <rect x="5" y="4" width="75" height="75" rx="6" fill="#141415" />
    </g>
    <mask
      id="mask0_692_388"
      style={{ maskType: "alpha" }}
      maskUnits="userSpaceOnUse"
      x="5"
      y="4"
      width="75"
      height="75"
    >
      <rect x="5.5" y="4.5" width="74" height="74" rx="5.5" stroke="#515050" />
    </mask>
    <g mask="url(#mask0_692_388)">
      <g filter="url(#filter1_f_692_388)">
        <ellipse cx="42.4999" cy="1.16983" rx="41.7453" ry="22.6415" fill="#535353" />
      </g>
    </g>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M45.7033 29.9048C46.8906 29.9048 48.0293 30.3863 48.8689 31.2433C49.7085 32.1004 50.1801 33.2628 50.1801 34.4749H54.657C55.4485 34.4749 56.2077 34.7959 56.7674 35.3673C57.3271 35.9386 57.6415 36.7136 57.6415 37.5216V52.7553C57.6415 53.5634 57.3271 54.3383 56.7674 54.9097C56.2077 55.4811 55.4485 55.8021 54.657 55.8021H30.7805C29.9889 55.8021 29.2298 55.4811 28.6701 54.9097C28.1103 54.3383 27.7959 53.5634 27.7959 52.7553V37.5216C27.7959 36.7136 28.1103 35.9386 28.6701 35.3673C29.2298 34.7959 29.9889 34.4749 30.7805 34.4749H35.2573C35.2573 33.2628 35.729 32.1004 36.5685 31.2433C37.4081 30.3863 38.5468 29.9048 39.7341 29.9048H45.7033ZM47.1956 37.5216H38.2419V52.7553H47.1956V37.5216ZM54.657 37.5216H50.1801V52.7553H54.657V37.5216ZM35.2573 37.5216H30.7805V52.7553H35.2573V37.5216ZM45.7033 32.9515H39.7341C39.3686 32.9516 39.0159 33.0886 38.7427 33.3365C38.4696 33.5844 38.2951 33.9261 38.2523 34.2967L38.2419 34.4749H47.1956C47.1955 34.1018 47.0613 33.7416 46.8184 33.4628C46.5756 33.184 46.2409 33.0058 45.8779 32.9622L45.7033 32.9515Z"
      fill="#DDDDFD"
    />
    <defs>
      <filter
        id="filter0_d_692_388"
        x="0"
        y="0"
        width="85"
        height="85"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          type="matrix"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feMorphology
          radius="1"
          operator="dilate"
          in="SourceAlpha"
          result="effect1_dropShadow_692_388"
        />
        <feOffset dy="1" />
        <feGaussianBlur stdDeviation="2" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix
          type="matrix"
          values="0 0 0 0 0.697115 0 0 0 0 0.697115 0 0 0 0 0.697115 0 0 0 0.11 0"
        />
        <feBlend
          mode="normal"
          in2="BackgroundImageFix"
          result="effect1_dropShadow_692_388"
        />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="effect1_dropShadow_692_388"
          result="shape"
        />
      </filter>
      <filter
        id="filter1_f_692_388"
        x="-27.5454"
        y="-49.7717"
        width="140.09"
        height="101.883"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feBlend
          mode="normal"
          in="SourceGraphic"
          in2="BackgroundImageFix"
          result="shape"
        />
        <feGaussianBlur stdDeviation="14.15" result="effect1_foregroundBlur_692_388" />
      </filter>
    </defs>
  </svg>
);

const TL_Line = () => (
  <motion.svg
    width="155"
    height="34"
    viewBox="0 0 155 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M-5.96046e-06 0.499998L33.574 0.5L33.574 33.5L155 33.5" stroke="#484848" />
    <path
      d="M-5.96046e-06 0.499998L33.574 0.5L33.574 33.5L155 33.5"
      stroke="url(#paint0_linear_693_399)"
      strokeOpacity="0.8"
    />
    <motion.defs>
      <motion.linearGradient
        id="paint0_linear_693_399"
        y1="12"
        initial={{
          x1: "26",
          x2: "8",
        }}
        animate={{
          x1: "86",
          x2: "100",
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
        }}
        // x1="25.5"
        // x2="7.32456"
        y2="0.00809443"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopOpacity="0" />
        <stop offset="1" stopColor="white" />
      </motion.linearGradient>
    </motion.defs>
  </motion.svg>
);

const M_Line = () => (
  <svg
    width="156"
    height="1"
    viewBox="0 0 156 1"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M2.14577e-06 0.5L156 0.5" stroke="#484848" />
    <path
      d="M2.14577e-06 0.5L156 0.5"
      stroke="url(#paint0_linear_693_403)"
      strokeOpacity="0.8"
    />
    <defs>
      <linearGradient
        id="paint0_linear_693_403"
        x1="33.4832"
        y1="15.576"
        x2="4.56627"
        y2="0.357024"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="white" stopOpacity="0" />
        <stop offset="1" stopColor="white" />
      </linearGradient>
    </defs>
  </svg>
);

const B_Line = () => (
  <svg
    width="155"
    height="34"
    viewBox="0 0 155 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M-5.96046e-06 33.5L33.574 33.5L33.574 0.499996L155 0.499991"
      stroke="#484848"
    />
    <path
      d="M-5.96046e-06 33.5L33.574 33.5L33.574 0.499996L155 0.499991"
      stroke="url(#paint0_linear_693_402)"
      strokeOpacity="0.8"
    />
    <defs>
      <linearGradient
        id="paint0_linear_693_402"
        x1="34"
        y1="23"
        x2="6.30446"
        y2="34.2495"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopOpacity="0" />
        <stop offset="1" stopColor="white" />
      </linearGradient>
    </defs>
  </svg>
);
