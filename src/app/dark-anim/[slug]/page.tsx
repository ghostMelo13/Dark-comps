
import { notFound } from "next/navigation";
import { darkComponentsBySlug } from "@/components/registry/animated";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = darkComponentsBySlug[slug];
  if (!meta) return notFound();

  const Comp = (await meta.load()).default;
  return <Comp />
}
