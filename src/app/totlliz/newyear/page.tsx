import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("newyear", "영문으로 한글 새해 인사 쓰기", "영문 대문자를 돌리고 쌓아 쓴 한글 새해 인사. 골라서 바꾸고 바로 보내세요.");

export default function Page() {
  return <View />;
}
