import { ClonedPageView, pageMetadata } from "@/components/ClonedPageView";
import { slugRoutes } from "@/lib/pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return slugRoutes.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return pageMetadata(`/${(await params).slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ClonedPageView path={`/${(await params).slug}`} />;
}
