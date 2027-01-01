import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("idol", "나의 아이돌에게 한글로 쓰기", "방탄소년단, 블랙핑크, 스트레이 키즈. 좋아하는 이름에 응원 팻말, 새해 인사, 생일 축하를 영문 글자로 만든 한글로 써 보내세요.");

export default function Page() {
  return <View />;
}
