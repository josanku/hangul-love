import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./AboutView";

export const metadata = meta("/59/about");

export default function Page() {
  return <><PageData path="/59/about" /><View /></>;
}
