"use client";

import Link from "next/link";
import { useState } from "react";
import Community from "@/components/Community";
import WehomeLogo from "@/components/WehomeLogo";
import { useLang } from "@/lib/i18n";

/**
 * Wehome and its Hangul projects. Facts come from public pages: wehome.me/about (2026-11-24), wehome.me/svc/gwm,
 * wehome.me/svc/hansul and the My Hangul Name release. Work that is running is kept apart from work that is only proposed.
 */
type Project = { img: string; pos?: string; href: string; name: [string, string]; hook: [string, string]; text: [string, string] };

const RUNNING: Project[] = [
  { img: "/pages/ko/p-001.jpg", pos: "50% 40%", href: "/book", name: ["한글정음", "Hangul Jeongeum"],
    hook: ["훈민정음을 오늘의 말로 다시 읽다", "Hunminjeongeum, retold for today"],
    text: ["훈민정음 해례본을 풀어 쓴 책입니다. 한국어판 『한글정음』과 영어판 『HANGUL, The Cosmic Philosophy』를 이곳에서 무료로 읽을 수 있습니다.", "A book that unfolds the 1446 text explaining Hangul. Read the Korean edition and the English edition, HANGUL, The Cosmic Philosophy, here for free."] },
  { img: "/wehome/mhn.jpg", href: "https://www.myhangulname.com", name: ["마이한글네임", "My Hangul Name"],
    hook: ["엠마도 겐타도 한글 이름이 생긴다", "Emma and Kenta get Hangul names too"],
    text: ["어느 나라 이름이든 소리 나는 대로 한글로 바꿔 주는 무료 서비스입니다. 위홈에 머무는 외국인 게스트에게 한글 이름을 선물하려고 시작했습니다.", "A free service that writes any name in Hangul by its sound. It began as a gift for foreign guests staying with Wehome."] },
  { img: "/totlliz/og-idol.jpg", href: "/totlliz", name: ["토틀리즈 한글", "TOTL LIZ"],
    hook: ["T를 뒤집으면 ㅗ가 된다", "Turn a T upside down and it becomes ㅗ"],
    text: ["영문 대문자를 돌리고 쌓아 한글을 쓰는 글꼴입니다. 직접 써 보고 새해 인사나 생일 축하로 보낼 수 있습니다.", "A typeface that turns and stacks capital letters to write Hangul. Try it, then send a New Year or birthday greeting."] },
  { img: "/pages/ko/p-339.jpg", href: "https://www.hangulart.com", name: ["한글아트", "Hangul Art"],
    hook: ["글자가 그림이 되고 춤을 춘다", "Letters turn into pictures and dance"],
    text: ["한글 낱자로 그리는 생성 예술입니다. 화면을 열 때마다 글자들이 새로운 그림을 만듭니다.", "Generative art drawn with the letters of Hangul. The letters make new pictures as you watch."] },
  { img: "/ashimeu-hangul.png", href: "/learn", name: ["ᄋᆞ시므 AhSiMeu", "AhSiMeu"],
    hook: ["한글을 59초 만에", "Hangul in 59 seconds"],
    text: ["하늘(ㆍ), 사람(ㅣ), 땅(ㅡ) 세 점에서 시작해 한글의 원리를 깨치는 배움입니다.", "Learn the logic of Hangul from three marks: sky (ㆍ), person (ㅣ) and earth (ㅡ)."] },
];

const PROPOSED: Project[] = [
  { img: "/wehome/hansul.jpg", href: "https://hansul.wehome.me", name: ["한슬", "Hansul"],
    hook: ["AI를 우리말로 부르면?", "What should AI be called in Korean?"],
    text: ["‘모두의 AI’를 부를 우리말 이름입니다. ‘한’은 크고 밝음, ‘슬’은 슬기를 뜻합니다. 처음에는 ‘온 누리’의 ‘온’을 붙인 온슬기를 생각했다가, ‘크다’는 뜻을 담으려고 한슬로 정했습니다. 더 좋은 이름이 나오면 그 이름으로 하자며 의견을 받고 있습니다.", "A Korean name for “AI for everyone”. Han means great and bright, and seul comes from seulgi, wisdom. An earlier idea was Onseulgi, wisdom of the whole world; Hansul was chosen to add the sense of greatness. Wehome is collecting opinions and is open to a better name."] },
];

const SIGNS: [string, string][] = [["光化門", "한자"], ["광화문", "한글"], ["GWANGHWAMUN", "English"], ["ようこそ", "日本語"], ["WELCOME", "Welcome"]];

export default function View() {
  const { tt } = useLang();
  const [sign, setSign] = useState(1);
  const h2 = { fontSize: "1.5rem", fontWeight: 800, margin: "44px 0 6px", color: "var(--accent)" } as const;
  const soft = { color: "var(--ink-soft)", margin: "0 0 16px", maxWidth: 680 } as const;

  const card = (p: Project) => {
    const body = (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.img} alt="" loading="lazy" style={{ display: "block", width: "100%", aspectRatio: "2 / 1", objectFit: "cover", objectPosition: p.pos, background: "#fff", borderBottom: "1px solid var(--line)" }} />
        <span style={{ display: "block", padding: "16px 18px 18px", wordBreak: "keep-all" }}>
          <span style={{ display: "block", color: "var(--red)", fontWeight: 700, fontSize: "0.95rem" }}>{tt(...p.hook)}</span>
          <strong style={{ display: "block", fontSize: "1.25rem", margin: "2px 0 6px" }}>{tt(...p.name)}</strong>
          <span style={{ display: "block", color: "var(--ink-soft)", lineHeight: 1.65 }}>{tt(...p.text)}</span>
        </span>
      </>
    );
    const look = { display: "block", overflow: "hidden", textDecoration: "none", color: "inherit" } as const;
    return p.href[0] === "/" ? <Link key={p.href} href={p.href} className="card" style={look}>{body}</Link> : <a key={p.href} href={p.href} target="_blank" rel="noopener" className="card" style={look}>{body}</a>;
  };
  const grid = { display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))" } as const;

  return (
    <div className="container" style={{ maxWidth: 1000, paddingTop: 40, paddingBottom: 24 }}>
      <a href="https://www.wehome.me" target="_blank" rel="noopener" style={{ display: "inline-block", marginBottom: 24 }}><WehomeLogo height={52} /></a>
      <h1 className="serif" style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 800, lineHeight: 1.2, margin: "0 0 12px", wordBreak: "keep-all" }}>{tt("위홈은 왜 한글을 할까요?", "Why does Wehome work on Hangul?")}</h1>
      <p style={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 720, margin: "0 0 12px", wordBreak: "keep-all" }}>
        {tt("위홈은 여행자가 한국 사람처럼 살아 보게 하는 회사입니다. 한국에서 만나는 가장 한국다운 것이 한글이라고 생각해, 한글을 알리고 나누는 일을 함께합니다.", "Wehome helps travelers live in Korea the way Koreans do. Nothing is more Korean than Hangul, so Wehome also works to share it with the world.")}
      </p>
      <p style={{ fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 720, margin: 0, wordBreak: "keep-all" }}>
        {tt("한글.love는 위홈의 사회적 가치 창출(SVC, Social Value Creation) 프로젝트입니다. 위홈 대표이자 한글 아티스트인 조산구가 이끌고 있습니다.", "Hangul.love is a Social Value Creation (SVC) project of Wehome, led by Jo SanKu, CEO of Wehome and a Hangul artist.")}
      </p>

      <h2 className="serif" style={h2}>{tt("지금 누릴 수 있는 것", "Ready to enjoy")}</h2>
      <p style={soft}>{tt("모두 무료입니다. 눌러서 바로 해 보세요.", "All free. Tap one and try it.")}</p>
      <div style={grid}>{RUNNING.map(card)}</div>

      <h2 className="serif" style={h2}>{tt("세상에 내놓은 제안", "Ideas put to the public")}</h2>
      <p style={soft}>{tt("아직 정해지거나 설치된 것이 아니라, 위홈이 제안하고 의견을 모으는 일입니다.", "These are proposals. Nothing has been decided or installed yet, and opinions are welcome.")}</p>
      <div style={grid}>
        <div className="card" style={{ overflow: "hidden" }}>
          <div style={{ aspectRatio: "2 / 1", background: "#0b0907", display: "grid", placeItems: "center", borderBottom: "1px solid var(--line)" }}>
            <div aria-live="polite" style={{ width: "78%", border: "8px solid #8a3b22", outline: "2px solid #2f6b57", background: "#14100c", color: sign ? "#ffe9a8" : "#c9a45a", textShadow: sign ? "0 0 18px rgba(255,214,110,.85)" : "none", textAlign: "center", fontWeight: 800, fontSize: SIGNS[sign][0].length > 6 ? "clamp(1.1rem, 4vw, 1.7rem)" : "clamp(2rem, 8vw, 3.1rem)", lineHeight: 1, height: "52%", display: "grid", placeItems: "center", letterSpacing: "0.06em" }} className="serif">{SIGNS[sign][0]}</div>
          </div>
          <div style={{ padding: "14px 18px 18px", wordBreak: "keep-all" }}>
            <div role="group" aria-label={tt("현판 바꾸기", "Change the sign")} style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 12 }}>
              {SIGNS.map(([, label], i) => <button key={label} type="button" aria-pressed={i === sign} className={`btn ${i === sign ? "btn-primary" : "btn-ghost"}`} style={{ padding: "0.35em 0.8em", fontSize: "0.85rem" }} onClick={() => setSign(i)}>{label}</button>)}
            </div>
            <span style={{ display: "block", color: "var(--red)", fontWeight: 700, fontSize: "0.95rem" }}>{tt("한자 현판은 그대로, 한글은 빛으로", "Keep the old sign, light up the Hangul")}</span>
            <strong style={{ display: "block", fontSize: "1.25rem", margin: "2px 0 6px" }}>{tt("광화문 투명 디지털 현판", "A transparent digital sign for Gwanghwamun")}</strong>
            <span style={{ display: "block", color: "var(--ink-soft)", lineHeight: 1.65 }}>{tt("경복궁 정문의 한자 현판 앞에 투명 화면을 두자는 제안입니다. 켜면 한글 ‘광화문’이 떠오르고, 끄면 지금의 현판이 그대로 보입니다. 위홈의 첫 사회적 가치 창출 프로젝트로, 2022년부터 캠페인을 이어 오고 있습니다.", "The idea: place a transparent screen in front of the Chinese-character sign on the main gate of Gyeongbokgung Palace. Turn it on and the name glows in Hangul; turn it off and the old sign is there as always. It is Wehome's first SVC project, campaigned for since 2022.")}</span>
            <a href="https://gwm.wehome.me" target="_blank" rel="noopener" style={{ display: "inline-block", marginTop: 10, textDecoration: "underline" }}>{tt("제안 자세히 보기", "See the proposal")}</a>
          </div>
        </div>
        {PROPOSED.map(card)}
      </div>

      <h2 className="serif" style={h2}>{tt("위홈은 어떤 회사인가요", "About Wehome")}</h2>
      <div style={{ maxWidth: 720, lineHeight: 1.8, wordBreak: "keep-all" }}>
        <p style={{ margin: "0 0 10px" }}>{tt("위홈은 ‘머물고 싶은 집’이라는 뜻입니다. 2019년 국내 최초로 공유숙박 실증특례를 받아 시작했고, 2026년 5월 7일 과학기술정보통신부의 임시허가로 전환되었습니다. 내국인과 외국인이 모두 합법으로 이용하는 공유숙박 플랫폼입니다.", "Wehome means a home you want to stay in. It began in 2019 with Korea's first regulatory exemption for home sharing, which became a temporary permit from the Ministry of Science and ICT on May 7, 2026. Both Koreans and visitors can use it legally.")}</p>
        <p style={{ margin: "0 0 10px" }}>{tt("집을 빌려주는 데서 그치지 않고 짐 보관, 공항 이동, eSIM, AI 여행 일정까지 이어 줍니다. 그 동네에서 한국 사람처럼 하루를 살아 보는 여행을 위홈은 ‘여행살다, K-LIVE’라고 부릅니다.", "Beyond the stay, it connects luggage storage, airport rides, eSIM and AI travel plans. Wehome calls it K-LIVE: spending the day in a neighborhood the way Koreans do.")}</p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
        <a href="https://www.wehome.me" target="_blank" rel="noopener" className="btn btn-primary">{tt("위홈에서 머물 집 찾기", "Find a home on Wehome")}</a>
        <a href="https://www.wehome.me/about" target="_blank" rel="noopener" className="btn btn-ghost">{tt("위홈 더 알아보기", "More about Wehome")}</a>
        <Link href="/propose" className="btn btn-ghost">{tt("협력 제안하기", "Propose a collaboration")}</Link>
      </div>
      <p style={{ margin: "18px 0 0", color: "var(--ink-soft)", fontSize: "0.9rem" }}>{tt("한글 프로젝트 문의", "Hangul project inquiries")}: <a href="mailto:hangul@wehome.me" style={{ textDecoration: "underline" }}>hangul@wehome.me</a></p>

      <Community title={tt("위홈과 한글", "Wehome and Hangul")} />
    </div>
  );
}
