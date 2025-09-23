// pages/example.tsx
"use client"
import CodeBlock from "@/components/syntax-highligher";

const sampleCode = `function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));`;

const ExamplePage = ({ title, code }: { title: string, code: string }) => {
  // const strinifiedCode = String(DarkAccordion);
  // console.log("code=---", code);
  return (
    <div className="p-8 bg-[#141414] dark:bg-gray-800">
      <h1 className="text-2xl font-bold mb-4 text-gray-200">
        {title}
      </h1>
      <CodeBlock
        code={code}
        language="tsx"
        showLineNumbers={false}
        startingLineNumber={1}
        theme={{
          light: "github-light",
          dark: "github-dark",
          dim: "github-dark-dimmed",
        }}
        defaultColor="dark"
        className="max-w-2xl p-0!"
      />
    </div>
  );
};

export default ExamplePage;
