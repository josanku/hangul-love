import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("old", "영문으로 옛한글 쓰기", "ㅿ ㆁ ㆆ ㅸ ㆍ과 여러 낱자가 겹친 옛한글을 영문 글자로 씁니다. 훈민정음 해례본의 낱말과 세종 서문을 고르거나 직접 쳐 보세요. Old Hangul written with English capitals.");

export default function Page() {
  return <View />;
}
