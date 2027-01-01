import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./View";

export const metadata = meta("/59/films");

export default function Page() {
  return <><PageData path="/59/films" /><View /></>;
}
