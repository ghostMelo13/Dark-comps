import React from "react";

export default function ShowcaseContainer({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="relative w-[70%] h-[80%] border border-zinc-700 text-white border-dashed flex flex-col items-center justify-center">
        <CornerDecor />
        {children}
      </div>
    </div>
  );
}

const CornerDecor = () => (
  <>
    <div className="corner-group absolute -top-[1px] -left-[1px] flex size-4 h-fit w-fit flex-col">
      <span className="h-px w-1 translate-x-[1px] bg-white" />
      <span className="h-1 w-px bg-white" />
    </div>
    <div className="corner-group absolute -top-[1px] -right-1 flex size-4 h-fit w-fit flex-col">
      <span className="h-px w-1 -translate-x-[4px] bg-white" />
      <span className="h-1 w-px bg-white" />
    </div>
    <div className="corner-group absolute -bottom-[1px] -left-[1px] flex size-4 h-fit w-fit flex-col">
      <span className="h-1 w-px bg-white" />
      <span className="h-px w-1 translate-x-[1px] bg-white" />
    </div>
    <div className="corner-group absolute -right-1 -bottom-[1px] flex size-4 h-fit w-fit flex-col">
      <span className="h-1 w-px bg-white" />
      <span className="h-px w-1 -translate-x-[4px] bg-white" />
    </div>
  </>
);
