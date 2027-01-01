"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useLang } from "@/lib/i18n";
import { ABOUTS, type About } from "@/lib/proposals";

const box = { width: "100%", padding: "0.7em 0.9em", borderRadius: 10, border: "1px solid var(--line)", background: "#fff", color: "var(--ink)", font: "inherit" } as const;

export default function View() {
  const { tt } = useLang();
  const [about, setAbout] = useState<About>("work");
  const [state, setState] = useState<"" | "busy" | "done" | "many" | "fail">("");

  useEffect(() => {
    const a = new URLSearchParams(location.search).get("about") as About;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (ABOUTS.includes(a)) setAbout(a);
  }, []);

  const names: Record<About, string> = {
    work: tt("함께 하고 싶은 일", "A project together"), license: tt("사용 허가", "Permission to use"),
    press: tt("취재와 강연", "Press and talks"), other: tt("그 밖", "Something else"),
  };

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "busy") return;
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch("/api/propose", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...Object.fromEntries(f), about, agree: f.has("agree") }) });
      setState(r.ok ? "done" : r.status === 429 ? "many" : "fail");
    } catch { setState("fail"); }
  };

  return (
    <div className="container" style={{ maxWidth: 680, paddingTop: 40, paddingBottom: 24 }}>
      <h1 className="serif" style={{ fontSize: "clamp(2rem, 6vw, 2.8rem)", fontWeight: 800, lineHeight: 1.2, margin: "0 0 10px" }}>{tt("협력 제안", "Work with us")}</h1>
      <p style={{ margin: "0 0 24px", fontSize: "1.1rem", color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt("한글로 함께 하고 싶은 일을 편하게 적어 주세요. 이메일을 따로 쓰지 않아도 바로 전해집니다.", "Tell us what you would like to do with Hangul. Your message reaches us directly from this page.")}</p>
      {state === "done" ? (
        <div role="status" className="card" style={{ padding: 24 }}>
          <strong style={{ fontSize: "1.2rem" }}>{tt("잘 받았습니다. 고맙습니다.", "We have your message. Thank you.")}</strong>
          <p style={{ margin: "8px 0 0" }}>{tt("적어 주신 이메일로 답을 드리겠습니다.", "We will reply to the email address you gave.")}</p>
        </div>
      ) : (
        <form onSubmit={send} style={{ display: "grid", gap: 18 }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={{ fontWeight: 700, marginBottom: 8, padding: 0 }}>{tt("어떤 일인가요", "What is it about?")}</legend>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {ABOUTS.map((a) => <button key={a} type="button" aria-pressed={a === about} className={`btn ${a === about ? "btn-primary" : "btn-ghost"}`} style={{ padding: "0.5em 1em" }} onClick={() => setAbout(a)}>{names[a]}</button>)}
            </div>
          </fieldset>
          <label><b>{tt("제안 내용", "Your message")}</b><textarea name="text" required rows={7} maxLength={3000} style={{ ...box, marginTop: 6, resize: "vertical" }} /></label>
          <label><b>{tt("이름", "Name")}</b><input name="name" required maxLength={60} autoComplete="name" style={{ ...box, marginTop: 6 }} /></label>
          <label><b>{tt("답을 받을 이메일", "Email for our reply")}</b><input name="email" type="email" required maxLength={120} autoComplete="email" style={{ ...box, marginTop: 6 }} /></label>
          <label><b>{tt("소속(선택)", "Organization (optional)")}</b><input name="org" maxLength={80} autoComplete="organization" style={{ ...box, marginTop: 6 }} /></label>
          <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", width: 1, height: 1, opacity: 0, pointerEvents: "none" }} />
          <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.92rem", color: "var(--ink-soft)", wordBreak: "keep-all" }}>
            <input name="agree" type="checkbox" required style={{ marginTop: 5 }} />
            <span>{tt("이름, 이메일, 소속과 제안 내용을 위홈이 답변과 협의에만 쓰고 1년 뒤 사이트에서 지우는 데 동의합니다. 동의하지 않으면 제안을 보낼 수 없습니다.", "I agree that Wehome may use my name, email, organization and message only to reply and discuss this proposal. They are removed from the site after one year. Without consent the form cannot be sent.")}</span>
          </label>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
            <button className="btn btn-primary" disabled={state === "busy"}>{state === "busy" ? tt("보내는 중", "Sending") : tt("제안 보내기", "Send proposal")}</button>
            <span role="status" style={{ color: "var(--red)" }}>
              {state === "many" && tt("잠시 뒤에 다시 보내 주세요.", "Please try again in a while.")}
              {state === "fail" && <>{tt("보내지 못했습니다. 이 주소로 보내 주세요.", "It could not be sent. Please write to this address.")} <a href="mailto:hangul@wehome.me">hangul@wehome.me</a></>}
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
