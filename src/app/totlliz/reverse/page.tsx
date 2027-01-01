import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import Experiment from "../Experiment";

export const metadata = meta("/totlliz/reverse");

export default function Page() {
  return <><PageData path="/totlliz/reverse" /><Experiment id="reverse" /></>;
}
