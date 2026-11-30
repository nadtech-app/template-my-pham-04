import { ClonedPageView, pageMetadata } from "@/components/ClonedPageView";

export const metadata = pageMetadata("/");

export default function Home() {
  return <ClonedPageView path="/" />;
}
