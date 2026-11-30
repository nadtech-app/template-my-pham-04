import { ClonedPageView, pageMetadata } from "@/components/ClonedPageView";

export const metadata = pageMetadata("/collections/all");

export default function Page() {
  return <ClonedPageView path="/collections/all" />;
}
