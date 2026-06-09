export default function GoatedTextPage() {
  return (
    <div className="min-h-screen bg-white px-8 py-12 max-w-4xl">
      {/* First paragraph — black by default; hovering a chunk dims the others */}
      <p className="text-[#222] text-base leading-relaxed font-normal mb-8 [&:has(.chunk:hover)_.chunk:not(:hover)]:text-[#bdbdbd]">
        <span className="chunk cursor-default group transition-colors duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
          Our goal is to help you{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">✏️</span>
            <W className="group-hover:text-blue-500">design</W>
          </span>{" "}
          a product that feels simple, clear, and{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">❤️</span>
            <W className="group-hover:text-red-500">delight</W>
          </span>{" "}
          to use.
        </span>{" "}
        <span className="chunk cursor-default group transition-colors duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
          In this{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">🤖</span>
            <W className="group-hover:text-yellow-500">AI</W>
          </span>{" "}
          era, everyone is shipping fast. Speed is no longer the bottleneck.
        </span>{" "}
        <span className="chunk cursor-default group transition-colors duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
          The new{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">🏆</span>
            <W className="group-hover:text-green-700">edge</W>
          </span>{" "}
          is shipping tastefully with quality, restraint, and a focus on user
          experience.
        </span>
      </p>

      {/* Second paragraph — supporting text; subtle lift on hover */}
      <p className="text-[#888] text-base leading-relaxed font-normal mb-10">
        <span className="group hover:text-[#222] transition-colors duration-[260ms] ease-[cubic-bezier(0.23,1,0.32,1)]">
          We work at the intersection of design and code. Unlike most designers or
          developers, we understand both deeply. From design tokens and components to
          the full design-to-dev workflow. We hand off designs in a way that makes
          vibe-coding easier and faster.
        </span>
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-6">
        <button className="bg-[#e8e8e8] hover:bg-[#d8d8d8] text-[#111] font-semibold text-sm px-5 py-2.5 rounded-full flex items-center gap-2 transition-[transform,background-color] duration-[160ms] ease-out active:scale-[0.97]">
          Book a call <span className="text-xs">›</span>
        </button>
        <button className="text-[#111] font-semibold text-sm bg-transparent border-none cursor-pointer hover:underline">
          Learn more about our process
        </button>
      </div>
    </div>
  );
}

function W({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-0">
        {children}
      </span>
      <span
        className={`absolute inset-0 flex items-center justify-center transition-[color,font-weight]  duration-[800ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:font-semibold ${className}`}
      >
        {children}
      </span>
    </span>
  );
}

// Inspo : https://x.com/writenicecode/status/2061695877379744023
