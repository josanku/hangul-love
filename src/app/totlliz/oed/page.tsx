import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./View";

export const metadata = meta("/totlliz/oed");

export default function Page() {
  return <><PageData path="/totlliz/oed" /><View /></>;
}
