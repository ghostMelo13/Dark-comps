// ------- Dark4 component --- Magnetic fillings card --------

"use client"
import MagneticFilingsCard from "@/components/custom/magnetic-filing-card";

export default function LuminatedCheckbox() {
  // const checkBoxTexts = ["Wake up in delusion that you are best in your field", "Become humbled by a junior", "Now google all day how become a better skibidi dev "]
  return (
    <div className="min-h-screen h-screen bg-black flex justify-center items-center">
      <div className="w-[80%] min-h-[70%] border border-zinc-700 border-dashed flex flex-col items-center justify-center">
        <MagneticFilingsCard />
      </div>
    </div>
  )
}