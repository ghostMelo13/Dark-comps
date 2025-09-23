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
    <div
      className={`${className} overflow-auto border border-dashed border-zinc-600 bg-[#141414]`}
    >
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
  )
}

export default CodeBlock;