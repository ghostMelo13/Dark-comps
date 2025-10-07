// -------- dither landing page ------
"use client"
import { Dithering } from '@paper-design/shaders-react';
import { useEffect, useRef, useState } from 'react';

export default function LuminatedCheckbox() {
  // const checkBoxTexts = ["Wake up in delusion that you are best in your field", "Become humbled by a junior", "Now google all day how become a better skibidi dev "]
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { width, height } = useElementSize<HTMLDivElement>(containerRef as React.RefObject<HTMLDivElement>);

  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div ref={containerRef} className="relative w-[70%] min-h-[80%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <Dithering
          width={Math.max(1, Math.floor(width))}
          height={Math.max(1, Math.floor(height))}
          colorBack="#000000"
          colorFront="#8c8c8c"
          shape="swirl"
          type="8x8"
          pxSize={1.6}
          speed={0.42}
          scale={4}
          rotation={72}
          offsetX={0.02}
        />
        <div className="absolute m-auto text-4xl text-white">Escape The Matrix</div>
      </div>
    </div>
  )
}


export function useElementSize<T extends HTMLElement>(ref: React.RefObject<T>) {
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      const cr = entry.contentRect;
      setSize({ width: cr.width, height: cr.height });
    })
    ro.observe(el);

    // initialize immediately
    const rect = el.getBoundingClientRect();
    setSize({ width: rect.width, height: rect.height });

    return () => ro.disconnect();
  }, [ref]);

  return size;
}