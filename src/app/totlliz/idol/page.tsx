import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("idol", "나의 아이돌 이름 쓰기", "좋아하는 이름과 응원하는 말을 영문 글자로 만든 한글로 써 보세요.");

export default function Page() {
  return <View />;
}
