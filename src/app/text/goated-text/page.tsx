export default function GoatedTextPage() {
  return (
    <div className="min-h-screen bg-white px-8 py-12 max-w-4xl">
      {/* First paragraph */}
      <p className="text-[#222] text-base leading-relaxed font-normal mb-8">
        <span className="group">
          <W>Our goal is to help you</W>{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">✏️</span>
            <span className="text-blue-500 font-bold">design</span>
          </span>{" "}
          <W>a product that feels simple, clear, and</W>{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">❤️</span>
            <span className="text-red-500 font-bold">delight</span>
          </span>{" "}
          <W>to use.</W>
        </span>{" "}
        <span className="group">
          <W>In this</W>{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">🤖</span>
            <span>AI</span>
          </span>{" "}
          <W>era, everyone is shipping fast. Speed is no longer the bottleneck.</W>
        </span>{" "}
        <span className="group">
          <W>The new</W>{" "}
          <span className="inline-flex items-center gap-1">
            <span className="text-base">🏆</span>
            <span>edge</span>
          </span>{" "}
          <W>
            is shipping tastefully with quality, restraint, and a focus on user
            experience.
          </W>
        </span>
      </p>

      {/* Second paragraph */}
      <p className="text-[#222] text-base leading-relaxed font-normal mb-10">
        <span className="group">  
          <span>
            We work at the intersection of design and code. Unlike most designers or
            developers, we understand both deeply. From design tokens and components to
            the full design-to-dev workflow. We hand off designs in a way that makes
            vibe-coding easier and faster.
          </span>
        </span>
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-6">
        <button className="bg-[#e8e8e8] hover:bg-[#d8d8d8] text-[#111] font-semibold text-sm px-5 py-2.5 rounded-full flex items-center gap-2 transition-colors">
          Book a call <span className="text-xs">›</span>
        </button>
        <button className="text-[#111] font-semibold text-sm bg-transparent border-none cursor-pointer hover:underline">
          Learn more about our process
        </button>
      </div>
    </div>
  );
}

function W({ children }: { children: string }) {
  const parts = children.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) =>
        /^\s+$/.test(part) ? (
          part
        ) : (
          <span key={i} className="relative inline-block">
            <span aria-hidden="true" className="opacity-0">
              {part}
            </span>
            <span className="absolute inset-0 flex items-center justify-center group-hover:font-semibold">
              {part}
            </span>
          </span>
        )
      )}
    </>
  );
}

// Inspo : https://x.com/writenicecode/status/2061695877379744023
