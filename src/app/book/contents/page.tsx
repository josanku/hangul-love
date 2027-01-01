import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./ContentsIndex";

export const metadata = meta("/book/contents");

export default function Page() {
  return <><PageData path="/book/contents" /><View /></>;
}
