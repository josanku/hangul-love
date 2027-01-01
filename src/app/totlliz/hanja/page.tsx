import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import Experiment from "../Experiment";

export const metadata = meta("/totlliz/hanja");

export default function Page() {
  return <><PageData path="/totlliz/hanja" /><Experiment id="hanja" /></>;
}
