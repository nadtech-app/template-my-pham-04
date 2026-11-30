import type { Metadata } from "next";
import { notFound } from "next/navigation";
import pages from "@/data/pages.json";
import { SitePage } from "@/components/sites/sudes/SitePage";

const entries = pages as { slug: string; title: string; description: string }[];
export const dynamicParams = false;
export function generateStaticParams() { return entries.filter(p => p.slug && !p.slug.includes("/")).map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = entries.find(p => p.slug === slug);
  return page ? { title: page.title, description: page.description } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!entries.some(p => p.slug === slug)) notFound();
  return <SitePage slug={slug} />;
}
