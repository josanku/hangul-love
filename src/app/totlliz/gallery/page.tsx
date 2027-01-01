import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import GalleryView from "./GalleryView";

export const metadata: Metadata = themeMeta("gallery", "모두의 글자", "토틀리즈 한글로 만든 글자를 모두 함께 보고 의견을 나누는 곳입니다.");

export default function GalleryPage() {
  return <GalleryView />;
}
