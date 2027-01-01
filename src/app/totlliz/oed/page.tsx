import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("oed", "옥스퍼드 사전에 오른 한국말", "대박, 오빠, 먹방, 해녀, 라면. 옥스퍼드 영어사전에 오른 한국말을 골라 영문 글자로 쓴 한글로 만들어 보세요.");

export default function Page() {
  return <View />;
}
