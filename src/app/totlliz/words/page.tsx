import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("words", "인기 한국 단어 쓰기", "사랑해, 찰랑찰랑, 두근두근, 윤슬. 드라마와 노래에서 듣는 말, 소리와 몸짓을 그린 말, 고운 우리말을 영문 글자로 만든 한글로 써 보세요.");

export default function Page() {
  return <View />;
}
