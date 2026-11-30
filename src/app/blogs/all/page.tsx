import { ClonedPageView, pageMetadata } from "@/components/ClonedPageView";

export const metadata = pageMetadata("/blogs/all");

export default function Page() {
  return <ClonedPageView path="/blogs/all" />;
}
