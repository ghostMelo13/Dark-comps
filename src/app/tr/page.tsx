// --- Playground ---
import ExamplePage from "@/components/code-block";
import { cn } from "@/lib/utils";
import fs from "node:fs/promises";
import path from "node:path";


export default async function LuminatedCheckbox() {
  // console.log("time --11");
  const filePath = path.join(process.cwd(), "src", "app", "(dark-components)", "dark1", "page.tsx");
  const code = await fs.readFile(filePath, "utf-8");
  // console.log("time --22");

  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="w-[80%] min-h-[70%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <div className="flex flex-col items-start">
          <ExamplePage title="DarkAccodtion source" code={code} />
        </div>
      </div>
    </div>
  )
}