import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("words", "인기 한국 단어 쓰기", "사랑해, 안녕, 윤슬, 미리내. 드라마와 노래에서 듣는 말과 고운 우리말을 영문 글자로 만든 한글로 써 보세요.");

export default function Page() {
  return <View />;
}
