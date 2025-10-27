import { darkRegistry } from "@/components/registry/animated";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const components = [...darkRegistry].sort((a, b) => a.day - b.day);

  return (
    <main className="flex flex-col justify-start items-center bg-zinc-950 text-zinc-300 min-h-screen">
      <div className="font-mono font-normal mt-14">
        Dark UI Components
      </div>
      <div className="comps-contain mt-10 w-full max-w-7xl grid grid-cols-4 gap-3 pb-12">
        {components.map((comp, index) => (
          <Link key={index} href={`/dark-anim/${comp.slug}`}>
            <li className="list-none group relative p-6 border border-dashed border-zinc-700 hover:bg-zinc-900">
              {/* decorative elems */}
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-t border-zinc-300 absolute -top-[1px] -left-[1px]" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-t border-zinc-300 absolute -top-[1px] -right-[1px]" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-l border-b border-zinc-300 absolute -bottom-[1px] -left-[1px]" />
              <span className="opacity-0 group-hover:opacity-100 w-2 h-2 border-r border-b border-zinc-300 absolute -bottom-[1px] -right-[1px]" />
              {/* decorative elems */}
              <span className="group-hover:text-zinc-500">
                {comp.title}
              </span>
            </li>
          </Link>
        ))}
      </div>
    </main>
  );
}
