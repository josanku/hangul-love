import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("birthday", "영문으로 한글 생일 축하 쓰기", "생일 축하해, 태어나 줘서 고마워. 많이 쓰는 생일 축하 말을 영문 글자로 쓴 한글로 골라 보내세요.");

export default function Page() {
  return <View />;
}
