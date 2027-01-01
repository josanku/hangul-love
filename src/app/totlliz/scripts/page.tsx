import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("scripts", "다른 문자로 한글 써 보기", "일본 가나, 아랍, 히브리, 태국, 타밀, 데바나가리, 캐나다 원주민 글자와 유니코드 도형으로 한글을 써 보세요. Write Hangul with the letters of other scripts.");

export default function Page() {
  return <View />;
}
