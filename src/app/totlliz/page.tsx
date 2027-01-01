import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./TotllizView";

export const metadata = meta("/totlliz");

export default function Page() {
  return <><PageData path="/totlliz" /><View /></>;
}
