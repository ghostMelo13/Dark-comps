import React from "react";
import ShikiHighlighter from "react-shiki";

interface CodeBlockProps {
  code: string;
  language: string;
  className?: string;
  showLineNumbers?: boolean;
  startingLineNumber?: number;
  // Optionally allow overriding theme(s)
  theme?:
  | string
  | { light: string; dark: string;[key: string]: string };
  defaultColor?: string
}

const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language,
  className = "",
  showLineNumbers = false,
  startingLineNumber = 1,
  theme = { light: "github-light", dark: "github-dark", dim: "github-dark-dimmed", },
  defaultColor = "dark",
}) => {
  // Trim code so leading/trailing newlines don’t mess up blank first/last line
  const trimmedCode = code.trimEnd();

  return (
    <div className="relative group">
      <div className="opacity-0 group-hover:opacity-100 z-10 absolute -left-[0px] -top-[0px] h-3 w-3 border-l border-t border-white/80" />
      <div className="opacity-0 group-hover:opacity-100 z-10 absolute -right-[0px] -top-[0px] h-3 w-3 border-r border-t border-white/80" />
      <div className="opacity-0 group-hover:opacity-100 z-10 absolute -right-[0px] -bottom-[0px] h-3 w-3 border-r border-b border-white/80" />
      <div className="opacity-0 group-hover:opacity-100 z-10 absolute -left-[0px] -bottom-[0px] h-3 w-3 border-l border-b border-white/80" />
      <div
        className={`${className} relative overflow-auto border border-dashed border-zinc-600 bg-[#141414]`}
      >

        {/* <div className="w-full h-full z-100 absolute inset-0  border border-red-400">
        </div> */}
        <ShikiHighlighter
          language={language}
          theme={theme}
          defaultColor={defaultColor}
          showLineNumbers={showLineNumbers}
          startingLineNumber={startingLineNumber}
          addDefaultStyles={false}
          // Tailwind will set background; Shiki’s minimal default styles help with coloring
          className="!p-4 text-sm font-mono bg-[#141414] max-h-[30rem] overflow-auto no-scrollbar"
          style={{ borderRadius: '0px !important' }}
        >
          {trimmedCode}
        </ShikiHighlighter>
      </div>
    </div>
  )
}

export default CodeBlock;