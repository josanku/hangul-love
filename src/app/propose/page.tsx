import type { Metadata } from "next";
import View from "./View";

const title = "협력 제안", description = "한글로 함께 하고 싶은 일을 남겨 주세요. 사용 허가, 전시와 상품, 교육, 취재 모두 좋습니다.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/propose" },
  openGraph: { title, description, url: "/propose", images: [{ url: "/wehome/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/wehome/og.jpg"] },
};

export default function Page() {
  return <View />;
}
