import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("newyear", "토틀리즈 한글로 새해 인사 전하세요", "영문 대문자를 돌리고 쌓아 쓴 한글 새해 인사. 직접 쓰거나 골라서 바로 보내세요.");

export default function Page() {
  return <View />;
}
