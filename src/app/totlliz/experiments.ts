type Two = [ko: string, en: string];

export const EXPERIMENTS: Record<"reverse" | "hanja", { src: string; name: Two }> = {
  reverse: { src: "/totlliz/reverse.html", name: ["거꾸로 토틀리즈: 한글 낱자로 영어 쓰기", "TOTL LIZ in reverse: English written in Hangul letters"] },
  hanja: { src: "/totlliz/hanja/index.html", name: ["토틀리즈 한자: 한자의 획을 영문 대문자로 쓰기", "TOTL LIZ Hanja: Chinese characters written with English capitals"] },
};
