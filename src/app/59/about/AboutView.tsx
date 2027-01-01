"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { Jamo, Shape } from "../letters";

const sheet = { background: "#fff", color: "#111", border: "1px solid var(--line)", borderRadius: 14, padding: "20px 14px", margin: "20px 0" } as const;
const row = { display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "clamp(24px, 9vw, 72px)" } as const;
const cell = { display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontSize: "0.9rem", textAlign: "center" } as const;

/** What the program is and why it works, from the author's words and the book. Each claim from the book names its page. */
export default function AboutView() {
  const { ko, tt } = useLang();
  const at = (koPages: number[], enPages: number[]): ReactNode => (
    <span style={{ color: "var(--ink-soft)", fontSize: "0.82em", whiteSpace: "nowrap" }}>
      {" ("}{(ko ? koPages : enPages).map((n, i) => <span key={n}>{i > 0 && ", "}<Link href={`/read/${ko ? "ko" : "en"}/${n}`}>{ko ? `${n}쪽` : `p. ${n}`}</Link></span>)}{")"}
    </span>
  );
  const shapes = [tt("하늘", "Heaven"), tt("사람", "Human"), tt("땅", "Earth")];
  const strokes: [string, string][] = [["ㆍ", tt("점", "Dot")], ["ㅣ", tt("세로선", "Vertical line")], ["ㅡ", tt("가로선", "Horizontal line")]];

  return (
    <div className="container-narrow prose serif" style={{ padding: "48px 20px", wordBreak: "keep-all" }}>
      <h1>{tt("59초 한글 소개", "About Hangul in 59 seconds")}</h1>
      <p style={{ fontSize: "1.2rem", fontWeight: 700 }}>{tt("한글은 배우는 것이 아니라 깨우치는 것입니다.", "You don't study Hangul. You awaken to it.")}</p>
      <p>{tt("59초 한글은 한글을 전혀 모르는 사람이 59초 안에 홀소리와 닿소리를 파악하고, 59분 안에 한글을 읽게 되는 것을 목표로 만든 프로그램입니다.", "Hangul in 59 seconds is a program for people who have never seen Hangul. Its goal is for you to grasp the vowels and consonants in 59 seconds, and to be reading Hangul within 59 minutes.")}</p>

      <h2>{tt("우주를 그린 가장 단순한 도형", "The universe in the simplest shapes")}</h2>
      <p>{tt("『한글정음』은 한글을 하늘, 사람, 땅의 어울림으로 우주를 표현한 글자로 풉니다. 셋을 줄여 하사땅이라고 부릅니다. 하늘은 동그라미, 사람은 세모, 땅은 네모입니다. 원, 세모, 네모를 줄이면 원세네입니다.", "The book HANGUL, The Cosmic Philosophy reads Hangul as a picture of the universe, made of heaven, human and earth. In Korean the three together are called Hasattang. Heaven is a circle, the human a triangle, earth a square. Those three shapes are called Wonsene.")}{at([48], [57, 58])}</p>
      <div style={{ ...sheet, ...row }}>{shapes.map((t, i) => <span key={i} style={cell}><Shape i={i} size={60} />{t}</span>)}</div>
      <p>{tt("같은 셋이 점, 세로선, 가로선으로도 나타납니다. 이것이 점세가선입니다. 한글의 모양은 이 기본 도형들을 본떴습니다.", "The same three also appear as a dot, a vertical line and a horizontal line, called Jeomsegaseon. The shapes of Hangul are modeled on these basic forms.")}{at([48], [58])}</p>
      <div style={{ ...sheet, ...row }}>{strokes.map(([k, t]) => <span key={k} style={cell}><Jamo k={k} size={60} />{t}</span>)}</div>

      <h2>{tt("외우지 않아도 되는 까닭", "Why there is so little to memorize")}</h2>
      <p>{tt("닿소리는 원세네에서 시작합니다. ㅇ, ㅅ, ㅁ에 네모를 나눈 ㄴ과 ㄱ을 더하면 바탕이 되는 다섯 글자이고, 여기에 획을 더하면 나머지가 나옵니다. ㅇ은 목구멍, ㅅ은 이, ㅁ은 입술의 모양이라서 글자를 보면 소리 나는 곳이 떠오릅니다.", "The consonants start from the three shapes. ㅇ, ㅅ and ㅁ, plus ㄴ and ㄱ from splitting the square, make five root letters, and added strokes give the rest. ㅇ is the throat, ㅅ a tooth and ㅁ the lips, so the shape of a letter hints at where its sound is made.")}{at([87], [57, 155])}</p>
      <p>{tt("홀소리는 점이 움직여 만듭니다. 점이 세로선의 오른쪽에 붙으면 ㅏ, 왼쪽에 붙으면 ㅓ, 가로선의 위에 붙으면 ㅗ, 아래에 붙으면 ㅜ입니다. 점을 하나 더하면 ㅑ, ㅕ, ㅛ, ㅠ가 됩니다.", "The vowels come from moving the dot. To the right of the vertical line it makes ㅏ, to the left ㅓ. Above the horizontal line it makes ㅗ, below it ㅜ. One more dot gives ㅑ, ㅕ, ㅛ and ㅠ.")}{at([102], [117])}</p>
      <p>{tt("그다음은 닿소리와 홀소리를 묶는 일뿐입니다. 글자를 하나씩 외우는 대신 몇 가지 패턴을 봅니다. 책은 이런 기하학의 원소로 다가가면 세계 사람 누구나 익숙한 패턴으로 빠르게 한글을 깨칠 수 있다고 말합니다.", "After that, you only put consonants and vowels together. Instead of memorizing letters one by one, you see a few patterns. The book says that, approached through these geometric elements, Hangul could be learned intuitively by people all over the world.")}{at([273], [311])}</p>

      <h2>{tt("세종의 바람에서 59초로", "From King Sejong's wish to 59 seconds")}</h2>
      <p>{tt("세종대왕은 사람들이 스승 없이도 스스로 깨우치기를 바랐습니다.", "King Sejong wanted everyone, even people without schooling, to be able to learn the letters on their own.")}{at([221], [253])} {tt("훈민정음 해례본의 맺음말은 지혜로운 사람은 아침 한나절이면 깨우치고, 더딘 사람도 열흘이면 익힌다고 적었습니다.", "The epilogue of the 15th-century Hunminjeongeum Haeryebon says that a wise person can master them in half a day, and a slow learner within ten days.")}{at([219], [251])}</p>
      <p>{tt("59초 한글은 그 뜻을 오늘의 영상과 표로 이어 갑니다. 59초에는 패턴을 보고, 59분 동안에는 그 패턴으로 글자를 하나씩 읽어 봅니다. 걸리는 시간은 사람마다 다를 수 있습니다. 서두르지 않아도 됩니다.", "Hangul in 59 seconds carries that wish into today's films and charts. In 59 seconds you see the pattern. In 59 minutes you use it to read, one syllable at a time. Everyone takes their own time, and there is no need to hurry.")}</p>

      <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
        <Link href="/59" className="btn btn-primary">{tt("59초 한글 시작하기", "Start Hangul in 59 seconds")}</Link>
        <Link href="/book" className="btn btn-ghost">{tt("책 읽기", "Read the book")}</Link>
      </p>
      <hr />
      <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem" }}>{tt("59초 한글은 『한글정음』을 쓴 위홈의 조산구 대표가 만들어 알리고 있습니다. 괄호 속의 숫자는 『한글정음』의 쪽수입니다.", "Hangul in 59 seconds is made and shared by Jo SanKu, CEO of Wehome and author of HANGUL, The Cosmic Philosophy. Page numbers refer to that book.")} <Link href="/wehome">{tt("위홈과 한글", "Wehome and Hangul")}</Link></p>
    </div>
  );
}
