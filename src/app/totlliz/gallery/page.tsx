import PageData from "@/components/PageData";
import { meta } from "@/lib/seo";
import View from "./GalleryView";

export const metadata = meta("/totlliz/gallery");

export default function Page() {
  return <><PageData path="/totlliz/gallery" /><View /></>;
}
