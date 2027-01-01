import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./FilmsView";

export const metadata = meta("/totlliz/films");

export default function Page() {
  return <><PageData path="/totlliz/films" /><View /></>;
}
