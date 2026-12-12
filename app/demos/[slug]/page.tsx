import { notFound } from "next/navigation";
import type { Metadata } from "next";
import DemoSite from "@/components/demos/DemoSite";
import { demos, getDemo } from "@/data/demos";

// Solo existen los cuatro slugs de data/demos.ts; cualquier otro da 404 en lugar
// de intentar renderizarse en runtime.
export const dynamicParams = false;

export function generateStaticParams() {
  return demos.map((demo) => ({ slug: demo.slug }));
}

// En Next 16 `params` es una Promise: hay que await-earla.
export async function generateMetadata({
  params,
}: PageProps<"/demos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) return {};

  // Sin `robots` acá: se hereda el noindex de app/demos/layout.tsx.
  return {
    title: `${demo.businessName}, ejemplo de ${demo.rubro.toLowerCase()}`,
    description: `Demo navegable de Ventisca para ${demo.rubro.toLowerCase()}. ${demo.businessName} es un negocio ficticio.`,
  };
}

export default async function DemoPage({ params }: PageProps<"/demos/[slug]">) {
  const { slug } = await params;
  const demo = getDemo(slug);
  if (!demo) notFound();

  return <DemoSite demo={demo} />;
}
