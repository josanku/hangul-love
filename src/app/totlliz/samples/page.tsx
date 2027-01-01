import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./View";

export const metadata = meta("/totlliz/samples");

export default function Page() {
  return <><PageData path="/totlliz/samples" /><View /></>;
}
