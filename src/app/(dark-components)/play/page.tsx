import { HTMLProps } from "react";

export default function Disco() {
  const gridArr = [
    [1, 2, 3, 4, 5],
    [6, 7, 8, 9, 10],
    [11, 12, 13, 14, 15],
    [16, 17, 18, 19, 20],
    [21, 22, 23, 24, 25],
  ];

  return (
    <div className="min-h-screen bg-zinc-900 flex flex-col gap-3 justify-center items-center">
      {/* <h1>Grid</h1> */}

      <div className="flex flex-col items-center gap-4">
        <h2 className="text-2xl text-white">Grid Boii</h2>

        <div className="aspect-square size-160 border border-zinc-800 [&>:last-child>*]:border-b-0">
          {gridArr.map((row, rowIdx) => (
            <div className="flex" key={`boxGroup-${rowIdx}`}>
              {row.map((n, colIdx) => (
                <Box
                  key={`box-${rowIdx}-${colIdx}`}
                  className="flex flex-1 aspect-square items-center justify-center border-r border-b border-cyan-900 text-white  tabular-nums last:border-r-0"
                >
                  {n}
                </Box>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const Box = (props: HTMLProps<HTMLDivElement>) => {
  return <div {...props}></div>;
};
