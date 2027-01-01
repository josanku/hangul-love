import type { Metadata } from "next";
import { themeMeta } from "../../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("newyear/pictures", "새해 인사 그림 30가지 내려받기", "영문 글꼴 30가지로 쓴 한글 새해 인사 그림을 한눈에 보고 내려받으세요.");

export default function Page() {
  return <View />;
}
