"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Community from "@/components/Community";

export default function About() {
  const { tt } = useLang();

  return (
    <div className="container-narrow prose serif" style={{ padding: "48px 20px" }}>
      <h1>{tt("소개", "About")}</h1>
      <p>{tt("한글.love는 한글을 세계와 나누기 위한 곳입니다. 세종이 남긴 소리의 과학을 누구나 읽고, 배우고, 즐길 수 있도록 두 권의 책을 온라인에 무료로 엽니다.", "Hangul.love exists to share Hangul with the world. It opens two books online, free, so anyone can read, learn, and enjoy the science of sound King Sejong left us.")}</p>
      <p>{tt("위홈의 사회적 가치 창출 프로젝트이고, 위홈 대표이자 한글 아티스트인 조산구가 이끌고 있습니다.", "It is a Social Value Creation project of Wehome, led by Jo SanKu, CEO of Wehome and a Hangul artist.")} <Link href="/wehome">{tt("위홈과 한글 프로젝트 보기", "See Wehome and its Hangul projects")}</Link></p>
      <h2>{tt("두 권의 책", "Two books")}</h2>
      <ul>
        <li><strong>『한글정음 — 우주비밀코드』</strong> ({tt("한국어", "Korean")})</li>
        <li><strong>『HANGUL, The Cosmic Philosophy』</strong> ({tt("영어", "English")})</li>
      </ul>
      <p>{tt("훈민정음의 창제 원리부터 첫소리·가운뎃소리·끝소리의 풀이, 정인지 서문, 그리고 한글 원형·한글아트·ᄋᆞ시므(AhSiMeu, 시므 스스로)까지, 원전을 오늘의 언어로 풀어냅니다.", "From the creation principles of Hunminjeongeum through the initial, medial, and final sounds, Jeong In-ji's postscript, and on to Hangul's archetypes, Hangul art, and AhSiMeu, the original text is retold for today.")}</p>
      <h2>{tt("함께 즐기기", "Keep exploring")}</h2>
      <ul>
        <li><Link href="/59/about">{tt("59초 한글 소개", "About Hangul in 59 seconds")}</Link></li>
        <li><a href="https://hangulart.com" target="_blank" rel="noopener">hangulart.com</a> — {tt("한글 생성 예술", "generative Hangul art")}</li>
        <li><a href="https://myhangulname.com" target="_blank" rel="noopener">myhangulname.com</a> — {tt("내 이름을 한글로", "your name in Hangul")}</li>
      </ul>
      <h2>{tt("만든 이", "Author")}</h2>
      <p>{tt("조산구", "Jo SanKu")} · <a href="mailto:hangul@wehome.me">hangul@wehome.me</a></p>
      <hr />
      <p style={{ color: "var(--ink-soft)", fontSize: "0.9rem" }}>{tt("영어 본문은 원본 PDF에서 자동 추출되어 일부 표기가 다듬어지는 중입니다.", "The English text is auto-extracted from the original PDF and is being refined.")}</p>
      <Community title={tt("소개 · Hangul Love", "About · Hangul Love")} />
    </div>
  );
}
