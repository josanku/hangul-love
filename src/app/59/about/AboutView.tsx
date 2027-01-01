"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { front59, stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import { Jamo, Shape } from "../films/letters";

const sheet = { background: "#fff", color: "#111", border: "1px solid var(--line)", borderRadius: 14, padding: "20px 14px", margin: "20px 0" } as const;
const row = { display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "clamp(24px, 9vw, 72px)" } as const;
const cell = { display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontSize: "0.9rem", textAlign: "center" } as const;

const th = { textAlign: "start", padding: "10px 8px", borderBottom: "2px solid currentColor" } as const;
const td = { padding: "10px 8px", borderBottom: "1px solid var(--line)", verticalAlign: "top" } as const;

/** What 59 Hangul is and why it works. The Korean text is the author's. */
export default function AboutView() {
  const { lang, tt } = useLang();
  const here = usePathname() ?? "/";
  const shapes = [tt("하늘", "Heaven"), tt("사람", "Human"), tt("땅", "Earth")];
  const strokes: [string, string][] = [["ㆍ", tt("점", "Dot")], ["ㅣ", tt("세로선", "Vertical line")], ["ㅡ", tt("가로선", "Horizontal line")]];
  const steps = [
    [tt("59초", "59 seconds"), tt("동그라미, 세모, 네모에서 닿소리와 홀소리가 나오는 모습을 봅니다", "You watch the consonants and vowels come out of a circle, a triangle and a square"), tt("한글의 패턴이 보입니다", "You can see the pattern of Hangul")],
    [tt("59분", "59 minutes"), tt("닿소리와 홀소리를 묶어 낱말을 읽습니다", "You put consonants and vowels together and read words"), tt("한글을 소리 내어 읽습니다", "You read Hangul out loud")],
    [tt("그다음 언제든", "Any time after"), tt("이름, 노래, 음식, 꽃처럼 궁금한 말을 읽으러 옵니다", "You come back to read what you are curious about: names, songs, food, flowers"), tt("읽을 수 있는 말이 늘어납니다", "You can read more and more words")],
  ];

  return (
    <div className="container-narrow prose serif" style={{ padding: "48px 20px", wordBreak: "keep-all" }}>
      <h1>{tt("59한글, 59초에 깨우치고 59분에 읽는 한글", "59 Hangul: see it in 59 seconds, read it in 59 minutes")}</h1>
      <p>{tt("한글은 배우는 것이 아니라 깨우치는 것입니다. 59한글은 한글을 전혀 모르는 사람이 59초에 한글의 원리를 깨우치고, 59분이면 한국 거리를 읽게 되는 놀이입니다. 참가 자격은 하나, 한글을 전혀 몰라야 합니다.", "You don't study Hangul. You wake up to it. 59 Hangul is a game for people who know no Hangul at all: in 59 seconds you see how the letters work, and in 59 minutes you can read a Korean street. There is only one requirement. You must know zero Hangul.")}</p>
      <div style={{ overflowX: "auto", margin: "20px 0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
          <thead><tr><th style={th}>{tt("단계", "Step")}</th><th style={th}>{tt("하는 일", "What you do")}</th><th style={th}>{tt("끝나면", "Afterwards")}</th></tr></thead>
          <tbody>{steps.map(([a, b, c]) => <tr key={a}><th scope="row" style={{ ...td, textAlign: "start", minWidth: 68 }}>{a}</th><td style={td}>{b}</td><td style={td}>{c}</td></tr>)}</tbody>
        </table>
      </div>

      <h2>{tt("한글은 하사땅, 원세네입니다", "Hangul is Hasattang, and Wonsene")}</h2>
      <p>{tt("한글에는 하늘과 사람과 땅이 들어 있습니다. 셋을 줄여 하사땅이라고 부릅니다. 하늘은 동그라미, 사람은 세모, 땅은 네모로 그립니다. 원, 세모, 네모를 줄이면 원세네입니다.", "Hangul holds heaven, human and earth. In Korean the three together are called Hasattang. Heaven is drawn as a circle, the human as a triangle and earth as a square. Those three shapes together are called Wonsene.")}</p>
      <p>{tt("닿소리는 이 세 도형에서 시작합니다. 동그라미는 ㅇ, 세모는 ㅅ, 네모는 ㅁ이 됩니다.", "The consonants start from these three shapes. The circle becomes ㅇ, the triangle ㅅ and the square ㅁ.")}</p>
      <div style={{ ...sheet, ...row }}>{shapes.map((t, i) => <span key={i} style={cell}><Shape i={i} size={60} />{t}</span>)}</div>
      <p>{tt("홀소리도 하늘, 사람, 땅에서 나옵니다. 하늘은 점 ㆍ, 사람은 세로선 ㅣ, 땅은 가로선 ㅡ입니다. 이 셋이 어울려 ㅏ, ㅓ, ㅗ, ㅜ가 태어납니다.", "The vowels come from heaven, human and earth too. Heaven is the dot ㆍ, the human the vertical line ㅣ, and earth the horizontal line ㅡ. Together they give birth to ㅏ, ㅓ, ㅗ and ㅜ.")}</p>
      <div style={{ ...sheet, ...row }}>{strokes.map(([k, t]) => <span key={k} style={cell}><Jamo k={k} size={60} />{t}</span>)}</div>

      <h2>{tt("한글은 스스로 깨우치도록 만든 글자입니다", "Hangul was made to be grasped on your own")}</h2>
      <p>{tt("1446년에 나온 훈민정음 해례본은 지혜로운 사람은 아침 한나절이면, 더딘 사람도 열흘이면 한글을 익힌다고 적었습니다. 세종대왕은 사람들이 스승 없이도 스스로 깨우치기를 바랐습니다.", "The Hunminjeongeum Haerye of 1446 says that a wise person can learn the letters before the morning is over, and a slow one within ten days. King Sejong wanted people to grasp them on their own, without a teacher.")}</p>
      <p>{tt("그럴 수 있는 까닭은 글자들이 서로 이어져 있기 때문입니다. ㅅ을 알면 ㅈ과 ㅊ이 따라오고, ㅏ를 알면 ㅑ가 따라옵니다. 닿소리 열넷과 홀소리 열, 스물네 글자로 오늘날 쓰는 한글 11,172자를 모두 적습니다. 배울 것은 적고, 읽을 수 있는 것은 많은 글자입니다.", "That works because the letters are connected. Once you know ㅅ, ㅈ and ㅊ follow. Once you know ㅏ, ㅑ follows. Fourteen consonants and ten vowels, 24 letters in all, write every one of the 11,172 syllables of modern Hangul. There is little to learn and a great deal to read.")}</p>

      <h2>{tt("한글은 함께 나눌 지적 축복입니다", "A blessing of the mind, made to be shared")}</h2>
      <p>{tt("한글은 인류가 신에게서 받은 최고의 지적 축복이고, 모든 인류가 누릴 가치입니다. 축복은 나눌수록 커집니다. 59한글은 이 좋은 축복을 온 세상 사람과 함께 나누려고 만들었습니다.", "We believe Hangul is the greatest blessing of the mind that humanity has received from the divine, and that it belongs to everyone. A blessing grows when it is shared. 59 Hangul was made to share this one with the whole world.")}</p>
      <p>{tt("즐겁게 깨우치고, 깨우친 한글을 쓰면서 우주의 원리를 터득합니다. 한글을 아는 것은 우주를 아는 것이고, 한글을 쓰는 것은 우주의 이치를 따르는 것입니다. 한글은 우주에서 왔고, 한글에는 우주가 있습니다.", "You wake up to it with joy, you use it, and in using it you grasp how the universe works. To know Hangul is to know the universe. To write it is to follow the order of the universe. Hangul came from the universe, and the universe is in Hangul.")}</p>
      <p>{tt("이 생각은 조산구의 책 『한글정음, 우주의 비밀코드』와 영문판 ", "These ideas come from Jo SanKu's books, 한글정음 and its English edition ")}<em>HANGUL, The Cosmic Philosophy</em>{tt("에 담겨 있습니다.", ".")}</p>

      <h2>{tt("공항에서 기다리는 한 시간이면 됩니다", "An hour at the airport is enough")}</h2>
      <p>{tt("한국으로 오는 비행기를 기다리는 동안 해 볼 수 있습니다. 한국에 오는 모든 사람이 거리의 글자를 읽으며 걷는 것, 그것이 59한글의 꿈입니다.", "You can try it while you wait for your flight to Korea. Our dream is that everyone who comes to Korea walks its streets reading the signs.")}</p>

      <h2>{tt("59초, 한글이 태어나는 순서를 봅니다", "59 seconds: the order in which Hangul is born")}</h2>
      <ol>
        <li>{tt("동그라미, 세모, 네모가 ㅇ, ㅅ, ㅁ이 됩니다.", "The circle, triangle and square become ㅇ, ㅅ and ㅁ.")}</li>
        <li>{tt("네모가 둘로 나뉘어 ㄴ과 ㄱ이 됩니다. 바탕이 되는 닿소리 다섯이 모였습니다.", "The square splits in two and becomes ㄴ and ㄱ. That makes the five root consonants.")}</li>
        <li>{tt("선을 긋고 점을 더합니다. 이것이 덧그음과 덧점입니다. ㅇ에서 ㅎ이, ㅅ에서 ㅈ과 ㅊ이, ㅁ에서 ㅂ과 ㅍ이, ㄴ에서 ㄷ과 ㅌ과 ㄹ이, ㄱ에서 ㅋ이 나옵니다.", "Draw a line, add a dot. ㅇ gives ㅎ, ㅅ gives ㅈ and ㅊ, ㅁ gives ㅂ and ㅍ, ㄴ gives ㄷ, ㅌ and ㄹ, and ㄱ gives ㅋ.")}</li>
        <li>{tt("같은 세 도형에서 점 ㆍ, 세로선 ㅣ, 가로선 ㅡ가 나옵니다.", "The same three shapes give the dot ㆍ, the vertical line ㅣ and the horizontal line ㅡ.")}</li>
        <li>{tt("점이 선의 오른쪽에 붙으면 ㅏ, 왼쪽은 ㅓ, 위는 ㅗ, 아래는 ㅜ입니다. 점이 하나 더 붙으면 ㅑ, ㅕ, ㅛ, ㅠ가 됩니다.", "A dot to the right of the line makes ㅏ, to the left ㅓ, above ㅗ, below ㅜ. One more dot makes ㅑ, ㅕ, ㅛ and ㅠ.")}</li>
        <li>{tt("모두 모으면 가로 다섯 칸, 세로 다섯 칸의 한글표 한 장이 됩니다.", "Put together, they fill one chart of Hangul, five across and five down.")}</li>
      </ol>
      <p>{tt("이때는 발음을 몰라도 괜찮습니다. 모양이 어떻게 이어지는지만 보면 됩니다. 한글을 만든 원리가 이 59초 안에 들어 있습니다.", "You don't need the sounds yet. Just see how the shapes connect. The principle behind Hangul is all in these 59 seconds.")}</p>

      <h2>{tt("59분, 그 원리로 읽습니다", "59 minutes: reading with that principle")}</h2>
      <p>{tt("이제 모양에 소리를 붙입니다. ㄱ과 ㅏ를 묶으면 가, 그 밑에 ㅇ을 받치면 강입니다. ㅎ, ㅏ, ㄴ을 묶으면 한이고, ㄱ, ㅡ, ㄹ을 묶으면 글입니다. 벌써 한글이라는 낱말을 읽었습니다.", "Now the shapes get their sounds. ㄱ and ㅏ make 가 (ga), and with ㅇ underneath it is 강 (gang). ㅎ, ㅏ and ㄴ make 한 (han). ㄱ, ㅡ and ㄹ make 글 (geul). You have just read the word 한글, Hangul.")}</p>
      <p>{tt("낱말을 보고, 먼저 소리 내어 읽고, 답을 확인합니다. 막히면 그 글자가 나온 자리로 돌아가 다시 봅니다. 이렇게 되풀이하며 59분을 채웁니다. 걸리는 시간은 사람마다 다를 수 있습니다.", "You look at a word, read it out loud, then check the answer. If you get stuck, you go back to where that letter came from. That is how the 59 minutes go. Some people need more time and some need less.")}</p>

      <h2>{tt("내 이름과 내가 좋아하는 말로 읽습니다", "Read your name and the words you love")}</h2>
      <p>{tt("가장 먼저 읽고 싶은 말은 사람마다 다릅니다. 내 이름일 수도 있고, 좋아하는 가수일 수도 있고, 어제 먹은 음식일 수도 있습니다.", "Everyone has a different first word they want to read. It may be your own name, a singer you like or something you ate yesterday.")}</p>
      <ul>
        <li>{tt("내 이름: 안나는 ㅇ, ㅏ, ㄴ과 ㄴ, ㅏ입니다.", "Your name: Anna is 안나, which is ㅇ, ㅏ, ㄴ and ㄴ, ㅏ.")}</li>
        <li>{tt("좋아하는 가수: BTS의 한글 이름은 방탄소년단입니다.", "A singer: BTS in Hangul is 방탄소년단 (bang-tan-so-nyeon-dan).")}</li>
        <li>{tt("좋아하는 음식: 김치, 라면, 비빔밥을 차림표에서 찾아 읽습니다.", "Food: find 김치 (kimchi), 라면 (ramyeon) and 비빔밥 (bibimbap) on the menu.")}</li>
      </ul>
      <p>{tt("좋아하는 말은 오래 기억에 남습니다.", "Words you love stay with you.")}</p>

      <h2>{tt("한 시간 뒤에도 언제든 다시 옵니다", "Come back any time")}</h2>
      <p>{tt("한 번 배웠다고 끝나지 않습니다. 오늘은 꽃 이름을, 다음에는 노래 제목을, 여행을 앞두고는 역 이름을 읽으러 오면 됩니다. 꽃이라는 글자도 ㄲ, ㅗ, ㅊ을 묶은 것입니다. 원리는 그대로이고 낱말만 새로워집니다.", "It doesn't end after one hour. Come for flower names today, song titles next time, and station names before your trip. Even 꽃 (flower) is just ㄲ, ㅗ and ㅊ put together. The principle stays the same and only the words are new.")}</p>

      <h2>{tt("즐기다 보면 읽게 됩니다", "Play, and you will be reading")}</h2>
      <p>{tt("첫 화면에는 바탕이 되는 놀이가 있습니다.", "The main games are on the front page.")}</p>
      <ul>
        <li>{tt("59초 도전: 동그라미, 세모, 네모를 눌러 스물다섯 글자를 직접 태어나게 합니다.", "The 59 seconds: tap a circle, a triangle and a square, and bring all 25 letters to life yourself.")}</li>
        <li>{tt("59분 길: 열두 판을 지나며 읽고, 판마다 시험을 봅니다. 레벨 테스트로 시작할 판을 찾을 수도 있습니다.", "The 59-minute road: twelve levels of reading, each with a test. A level test can tell you where to start.")}</li>
        <li>{tt("꼭 쓰는 말: 안녕하세요, 고맙습니다, 얼마예요처럼 한국에서 바로 쓰는 열여섯 마디를 읽고 말합니다.", "Words you will need: read and say sixteen phrases for Korea, such as 안녕하세요 (hello), 고맙습니다 (thank you) and 얼마예요 (how much is it?).")}</li>
        <li>{tt("내 이름과 좋아하는 것: 이름, 가수, 음식, 꽃으로 읽습니다.", "Your name and what you love: read with names, singers, food and flowers.")}</li>
      </ul>
      <p>{tt("새로 떠오른 놀이는 시험 자리에 먼저 올립니다. 정말 좋은 것만 첫 메뉴로 올라갑니다.", "New ideas go to the Lab first. Only the really good ones move up to the menu.")}</p>
      <ul>
        <li>{tt("시와 노래: 서시, 진달래꽃, 엄마야 누나야, 아리랑을 한 낱말씩 읽습니다. 막히는 낱말은 낱자로 풀어 보여 줍니다.", "Poems and songs: read 서시, 진달래꽃, 엄마야 누나야 and Arirang one word at a time. A word you are stuck on comes apart into its letters.")}</li>
        <li>{tt("소리와 몸짓 말: 멍멍, 반짝반짝, 데굴데굴이 뜻대로 움직입니다.", "Words that move: 멍멍 (woof), 반짝반짝 (twinkle) and 데굴데굴 (rolling) act out what they mean.")}</li>
        <li>{tt("한 상 차리기: 음식 그림을 보고 차림표에서 이름을 찾습니다.", "Set a Korean table: see the dish and find its name on the menu.")}</li>
        <li>{tt("공항에서 홍대까지 걷기: 밤거리 간판을 읽으며 길을 찾습니다.", "Walk from the airport to Hongdae: find your way by reading the night signs.")}</li>
        <li>{tt("한글 블록 한테: 조산구가 2021년에 만든 놀이를 이어받았습니다.", "HanTe, the Hangul blocks: based on a game Jo SanKu made in 2021.")}</li>
        <li>{tt("열 낱말 챌린지: 초시계를 켜고 읽는 모습을 녹화해 간직합니다.", "Ten-word challenge: start the stopwatch, and record yourself reading to keep.")}</li>
      </ul>

      <p style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
        <a href={front59(lang)} className="btn btn-primary">{tt("59초부터 시작하기", "Start with the 59 seconds")}</a>
        <Link href={stay(here, "/59/films")} className="btn btn-ghost">{tt("영상과 한글표", "Films and charts")}</Link>
        <Link href={stay(here, "/book")} className="btn btn-ghost">{tt("책 읽기", "Read the book")}</Link>
      </p>
      <hr />
      <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem" }}>{tt("59한글은 『한글정음』을 쓴 위홈의 조산구 대표가 만들어 알리고 있습니다.", "59 Hangul is made and shared by Jo SanKu, CEO of Wehome and author of HANGUL, The Cosmic Philosophy.")} <Link href={stay(here, "/wehome")}>{tt("위홈과 한글", "Wehome and Hangul")}</Link></p>
    </div>
  );
}
