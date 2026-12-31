import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("name", "내 이름을 한글로 쓰기", "어느 나라 이름이든 한글로 바꾸고 영문 글자로 그려 줍니다. 친구에게 한글아트로 선물해 보세요.");

export default function Page() {
  return <View />;
}
