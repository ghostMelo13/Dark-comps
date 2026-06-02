export default function GoatedTextPage() {
  return (
    <div className="min-h-screen bg-white px-8 py-12 max-w-4xl">
      {/* First paragraph */}
      <p className="text-[#222] text-3xl leading-relaxed font-normal mb-12">
        Our goal is to help you{" "}
        <span className="inline-flex items-center gap-1">
          <span className="text-2xl">✏️</span>
          <span className="text-blue-500 font-bold">design</span>
        </span>{" "}
        a product that feels simple, clear, and{" "}
        <span className="inline-flex items-center gap-1">
          <span className="text-2xl">❤️</span>
          <span className="text-red-500 font-bold">delight</span>
        </span>{" "}
        <span className="text-[#888]">
          to use. In this{" "}
          <span className="inline-flex items-center gap-1 align-middle">
            <span className="text-2xl">🤖</span>
          </span>{" "}
          AI era, everyone is shipping fast. Speed is no longer the bottleneck. The new{" "}
          <span className="inline-flex items-center gap-1 align-middle">
            <span className="text-2xl">🏆</span>
          </span>{" "}
          edge is shipping tastefully with quality, restraint, and a focus on user
          experience.
        </span>
      </p>

      {/* Second paragraph */}
      <p className="text-[#222] text-3xl leading-relaxed font-normal mb-16">
        We work at the intersection of design and code. Unlike most designers or
        developers, we understand both deeply. From design tokens and components to the
        full design-to-dev workflow. We hand off designs in a way that makes vibe-coding
        easier and faster.
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-8">
        <button className="bg-[#e8e8e8] hover:bg-[#d8d8d8] text-[#111] font-semibold text-xl px-7 py-4 rounded-full flex items-center gap-2 transition-colors">
          Book a call <span className="text-lg">›</span>
        </button>
        <button className="text-[#111] font-semibold text-xl bg-transparent border-none cursor-pointer hover:underline">
          Learn more about our process
        </button>
      </div>
    </div>
  );
}

// Inspo : https://x.com/writenicecode/status/2061695877379744023
