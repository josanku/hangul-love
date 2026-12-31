import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("words", "인기 한국 단어 쓰기", "대박, 오빠, 먹방, 떡볶이. 영어가 된 한국말을 영문 글자로 만든 한글로 써 보세요.");

export default function Page() {
  return <View />;
}
