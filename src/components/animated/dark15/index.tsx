"use client";
import { cn } from "@/lib/utils";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import Image from "next/image";

export default function Dark15() {
  const scrollRef = useRef(null);
  const { scrollY, scrollYProgress } = useScroll({
    container: scrollRef,
  });
  const [YProgress, setYProgress] = useState(0);
  const [topPos, setTopPos] = useState("sticky");

  const scaleSpr = useSpring(0.62, {
    stiffness: 750,
    damping: 45,
    bounce: 0,
  });

  // const [y, setY] = useState(0);
  // const [p, setP] = useState(0);

  // useMotionValueEvent(scrollY, "change", (v) => setY(v));
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // setP
    if (v > 0.5) {
      setTopPos("relative");
    } else {
      setTopPos("sticky");
    }
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v > 0.21) {
      scaleSpr.set(0.42);
      return;
    }
    scaleSpr.set(1 - (v + 0.38));
  });
  const yOffset = useTransform(
    scrollYProgress,
    [0, 0.11, 0.18, 1],
    [0, -67, -97, -1170]
  );

  return (
    <div
      className={cn(
        "w-full h-screen flex flex-col min-w-0 gap-5 items-center justify-center bg-zinc-950 text-zinc-200"
      )}
    >
      {/* <div className="fixed top-20 z-50 rounded bg-black/70 px-3 py-2 text-xs">
        <div>scrollY: {Math.round(y)}</div>
        <div>scrollYProgress: {p.toFixed(3)}</div>
      </div> */}
      <div
        ref={scrollRef}
        className=" w-[26rem] h-[30rem] shrink-0 flex flex-col min-h-0 min-w-0 gap-4 overflow-auto scrollbar-dark"
      >
        <motion.div
          style={{
            scale: scaleSpr,
            y: yOffset,
          }}
          // initial={{ opacity: 0, scale: 0.6 }}
          // whileInView={{ opacity: 1, scale: 1 }}
          // transition={{ duration: 1, ease: "easeOut" }}
          className={cn(
            "w-[20rem] h-[20rem] bg-zinc-700 shrink-0 self-center top-0 sticky grid grid-cols-2 grid-rows-2 overflow-hidden rounded-md"
          )}
        >
          {[images[0], images[1], images[2], images[0]].map(
            (src, i) => (
              <div
                key={i}
                className="relative w-full h-full overflow-hidden"
              >
                <Image
                  src={src}
                  alt="img"
                  fill
                  className="object-cover"
                />
              </div>
            )
          )}
        </motion.div>
        <div className="flex flex-col gap-2">
          {/* create song list  */}
          <div className="mt-4 mb-3 text-lg font-semibold">
            Beats to Work
          </div>
          {songs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </div>
    </div>
  );
}

const images = [
  "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1275",
  "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688",
];

type Song = {
  id: number;
  title: string;
  artist: string;
  album: string;
  image: string;
  duration: string;
};

// Generate pleasant-looking dummy songs (18 items) with deterministic image selection
const songs: Song[] = Array.from({ length: 18 }, (_, index) => {
  const id = index + 1;
  const titlePool = [
    "Midnight Echo",
    "Neon Skies",
    "Velvet Horizon",
    "Electric Bloom",
    "Glass Rivers",
    "Echoes of You",
    "Daydream Drive",
    "Moonlit Avenue",
    "Static Hearts",
    "Waves and Wires",
    "Amber Nights",
    "Quiet Thunder",
    "Silver Lines",
    "Lost in Motion",
    "Gravity Lies",
    "Soft Parade",
    "Paper Airplanes",
    "Crimson City",
  ];
  const artistPool = [
    "Chelsea Carter",
    "Phoebe Ryan",
    "Quinn XXI",
    "Matt Suda",
    "Luna Fields",
    "Atlas Grey",
    "Ivy Monroe",
    "Nova Park",
    "Harbor Lights",
  ];
  const albumPool = [
    "How To Be Human",
    "How It Used to Feel",
    "A Letter To My Younger Self",
    "JAMS",
    "Collection",
    "Afterglow",
  ];
  // simple seeded pick so images don't reshuffle on re-render
  const imageIndex = ((id + 3) * 7) % images.length;
  const minutes = 2 + ((id * 7) % 3); // 2-4 mins
  const seconds = String((id * 37) % 60).padStart(2, "0");

  return {
    id,
    title: titlePool[index % titlePool.length],
    artist: artistPool[index % artistPool.length],
    album: albumPool[index % albumPool.length],
    image: images[imageIndex],
    duration: `${minutes}:${seconds}`,
  };
});

function SongCard({ song }: { song: Song }) {
  return (
    <div className="group flex items-center gap-3 rounded-md border border-zinc-800 bg-zinc-900/40 p-2 hover:bg-zinc-900 transition-colors">
      <Image
        src={song.image}
        alt={song.title}
        width={48}
        height={48}
        className="h-12 w-12 shrink-0 rounded object-cover"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-zinc-100">
            {song.title}
          </p>
          <span className="text-[10px] tabular-nums text-zinc-400 -mb-[18px]">
            {song.duration}
          </span>
        </div>
        <p className="truncate text-xs text-zinc-400">
          {song.artist} • {song.album}
        </p>
      </div>
      <button className="ml-auto rounded bg-zinc-800 px-2 py-1 text-[10px] text-zinc-300 opacity-0 transition-opacity group-hover:opacity-100">
        Play
      </button>
    </div>
  );
}
