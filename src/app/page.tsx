import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import Home from "./Home";

export const metadata = meta("/");

export default function Page() {
  return <><PageData path="/" /><Home /></>;
}
