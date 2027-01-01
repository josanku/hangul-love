import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./View";

export const metadata = meta("/wehome");

export default function Page() {
  return <><PageData path="/wehome" /><View /></>;
}
