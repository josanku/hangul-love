import type { Metadata } from "next";
import { themeMeta } from "../themeMeta";
import View from "./View";

export const metadata: Metadata = themeMeta("samples", "글꼴과 모양 보기", "'사랑해요 위홈'을 온갖 글꼴과 색, 바탕, 배치, 그림으로 써 본 견본 모음. 마음에 드는 것을 눌러 내 말로 바꿔 써 보세요.");

export default function Page() {
  return <View />;
}
