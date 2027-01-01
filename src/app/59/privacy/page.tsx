import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { joinOn, LINK_MINUTES } from "@/lib/join59";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "59한글 개인정보 안내 · 59 Hangul privacy", robots: { index: false } };

// 책임지는 곳: 사용자가 정하면 여기만 고칩니다.
const WHO = { ko: "위홈", en: "Wehome", mail: "hangul@wehome.me" };
const SINCE = "2027-01-02";

type Row = [string, string, string];
const T = ({ head, rows }: { head: Row; rows: Row[] }) => (
  <div style={{ overflowX: "auto", margin: "16px 0" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
      <thead><tr>{head.map((h) => <th key={h} style={{ textAlign: "start", padding: "10px 8px", borderBottom: "2px solid currentColor" }}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={{ padding: "10px 8px", borderBottom: "1px solid var(--line)", verticalAlign: "top" }}>{c}</td>)}</tr>)}</tbody>
    </table>
  </div>
);

/** What signing up to 59한글 keeps, for how long, and who handles it. Opens together with the sign-up itself. */
export default function Page() {
  if (!joinOn()) notFound();
  return (
    <div className="container-narrow prose" style={{ padding: "48px 20px", wordBreak: "keep-all" }}>
      <section id="ko" lang="ko">
        <p><a href="#en" lang="en">English</a></p>
        <h1>59한글 개인정보 안내</h1>
        <p>59한글은 가입하지 않아도 모두 쓸 수 있습니다. 가입은 기기를 바꿔도 레벨과 기록을 이어 가려는 분을 위한 것입니다. 이름, 사진, 생년월일, 비밀번호는 받지 않습니다.</p>
        <h2>모으는 것과 까닭</h2>
        <T head={["모으는 것", "쓰는 까닭", "두는 기간"]} rows={[
          ["가입한 방법(구글, 라인 등)과, 그곳에서 받은 회원 번호나 이메일 주소, 전화번호를 되돌릴 수 없게 바꾼 값", "다시 왔을 때 같은 분인지 알아보기", "탈퇴할 때까지. 마지막으로 온 날부터 1년이 지나면 지움"],
          ["놀이 기록: 레벨, 읽은 낱말, 즐긴 시간, 배지, 직접 적은 이름과 낱말", "기기를 바꿔도 이어 가기", "위와 같음"],
          ["이메일 주소 (하루 한 낱말을 부탁한 분만)", "하루 한 낱말 보내기", "그만 받기를 누르면 바로 지움"],
          ["로그인 쿠키", "로그인 이어 가기", "180일, 또는 나갈 때까지"],
        ]} />
        <p>이메일로 가입할 때 적은 주소는 링크를 보내는 {LINK_MINUTES}분 동안만 둡니다. 전화번호는 인증번호를 보내는 데에만 쓰고 저장하지 않습니다. 잦은 요청을 막으려고 인터넷 주소를 바꾼 값을 한 시간 동안 둡니다. 순위표는 가입과 관계없이, 스스로 올린 별명과 기록만 보여 줍니다.</p>
        <h2>일을 맡기는 곳</h2>
        <p>아래 회사의 서버는 한국 밖에 있을 수 있어, 가입하면 위의 정보가 인터넷을 통해 나라 밖에서 처리됩니다. 원하지 않으면 가입하지 않고 쓰시면 됩니다.</p>
        <T head={["회사", "하는 일", "받는 것"]} rows={[
          ["Vercel, Upstash (미국)", "사이트 운영과 저장", "위 표의 정보"],
          ["Resend (미국)", "이메일 보내기", "이메일 주소"],
          ["Twilio (미국)", "인증번호 보내고 확인하기", "전화번호"],
        ]} />
        <p>구글, 애플, 페이스북, X, 디스코드, 라인, 카카오로 들어오면 그 회사가 로그인을 확인해 줍니다. 놀이 기록은 그 회사에 보내지 않습니다.</p>
        <h2>보고, 고치고, 지우기</h2>
        <p>가입 화면의 &lsquo;탈퇴하고 모두 지우기&rsquo;를 누르면 회원 정보와 저장된 기록을 바로 지웁니다. 로그인할 수 없거나 기록을 받아 보고 싶으면 아래 주소로 알려 주세요. 만 14세 미만은 가입하지 않고 쓸 수 있습니다.</p>
        <p>책임지는 곳: {WHO.ko} · <a href={`mailto:${WHO.mail}`}>{WHO.mail}</a><br />{SINCE}부터</p>
      </section>
      <hr style={{ margin: "48px 0" }} />
      <section id="en" lang="en">
        <p><a href="#ko" lang="ko">한국어</a></p>
        <h1>59 Hangul and your privacy</h1>
        <p>You can use all of 59 Hangul without signing up. Signing up only keeps your level and progress when you change devices. We never ask for your name, photo, date of birth or a password.</p>
        <h2>What we keep and why</h2>
        <T head={["What", "Why", "How long"]} rows={[
          ["How you signed up (Google, LINE and so on), and your member number there, email address or phone number turned into a code that cannot be turned back", "To know it is you when you return", "Until you leave, or one year after your last visit"],
          ["Your progress: level, words read, time played, badges, and any name or words you typed", "To carry on from any device", "The same"],
          ["Your email address, only if you ask for the daily word", "To send the daily word", "Deleted as soon as you stop it"],
          ["A sign-in cookie", "To keep you signed in", "180 days, or until you sign out"],
        ]} />
        <p>An address typed to sign in by email is kept for the {LINK_MINUTES} minutes the link works. A phone number is used only to send the code and is not stored. To stop abuse, we keep a coded form of your internet address for an hour. The rankings have nothing to do with signing up: they show only the nickname and time you chose to put there.</p>
        <h2>Companies that work for us</h2>
        <T head={["Company", "What it does", "What it receives"]} rows={[
          ["Vercel, Upstash (USA)", "Runs the site and stores the data", "What the first table lists"],
          ["Resend (USA)", "Sends email", "Email address"],
          ["Twilio (USA)", "Sends and checks the code", "Phone number"],
        ]} />
        <p>If you use Google, Apple, Facebook, X, Discord, LINE or Kakao, that company confirms your sign-in. We do not send them your progress.</p>
        <h2>See it, fix it, delete it</h2>
        <p>&ldquo;Leave and delete everything&rdquo; on the sign-up page deletes your member record and saved progress at once. If you cannot sign in, or want a copy, write to the address below. If you are under 14, please play without signing up.</p>
        <p>Responsible: {WHO.en} · <a href={`mailto:${WHO.mail}`}>{WHO.mail}</a><br />From {SINCE}</p>
      </section>
    </div>
  );
}
