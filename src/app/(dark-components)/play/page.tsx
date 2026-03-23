import { HTMLProps } from "react";

export default function Playground() {
  return (
    <div className="min-h-screen bg-zinc-900 flex items-center justify-center">
      <div className="flex flex-col gap-4">
        <h2 className="text-2xl text-white">Grid Boii</h2>

        <div className="aspect-square size-[40rem] border border-zinc-800">
          <div className="flex ">
            {Array.from({ length: 5 }).map((_, idx: number) => (
              <Box
                key={`box-${idx}`}
                className=" flex-1 aspect-square border-r border-b border-zinc-800 [&:last-child]:border-r-0"
              />
            ))}
          </div>
          <div className="flex ">
            {Array.from({ length: 5 }).map((_, idx: number) => (
              <Box
                key={`box-${idx}`}
                className=" flex-1 aspect-square border-r border-b border-zinc-800 [&:last-child]:border-r-0"
              />
            ))}
          </div>
          <div className="flex ">
            {Array.from({ length: 5 }).map((_, idx: number) => (
              <Box
                key={`box-${idx}`}
                className=" flex-1 aspect-square border-r border-b border-zinc-800 [&:last-child]:border-r-0"
              />
            ))}
          </div>
          <div className="flex ">
            {Array.from({ length: 5 }).map((_, idx: number) => (
              <Box
                key={`box-${idx}`}
                className=" flex-1 aspect-square border-r border-b border-zinc-800 [&:last-child]:border-r-0"
              />
            ))}
          </div>
          <div className="flex ">
            {Array.from({ length: 5 }).map((_, idx: number) => (
              <Box
                key={`box-${idx}`}
                className=" flex-1 aspect-square border-r border-zinc-800 [&:last-child]:border-r-0"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const Box = (props: HTMLProps<HTMLDivElement>) => {
  return <div {...props}></div>;
};
