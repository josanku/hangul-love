import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("newyear", "토틀리즈 한글로 새해 인사 전하세요", "독특한 토틀리즈 한글로 새해 인사를 전해 보세요.");

export default function Page() {
  return <View />;
}
