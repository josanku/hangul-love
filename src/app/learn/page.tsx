import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./View";

export const metadata = meta("/learn");

export default function Page() {
  return <><PageData path="/learn" /><View /></>;
}
