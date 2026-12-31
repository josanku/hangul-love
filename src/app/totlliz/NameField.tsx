"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { isForeign, toHangul, whyNot } from "./themes";
import { field, pill } from "./ui";

/** A name box that can turn a foreign name into Hangul in place. */
export default function NameField({ label, value, placeholder, onChange }: { label: string; value: string; placeholder: string; onChange: (v: string) => void }) {
  const { lang } = useLang();
  const ko = lang === "ko";
  const [busy, setBusy] = useState(false);
  const [said, setSaid] = useState("");
  const go = async () => {
    if (busy || !isForeign(value)) return;
    setBusy(true);
    setSaid("");
    try {
      onChange((await toHangul(value, lang)).variants[0].options[0]);
    } catch (e) {
      setSaid(whyNot(e, ko));
    }
    setBusy(false);
  };
  return (
    <form onSubmit={(e) => { e.preventDefault(); go(); }} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
      <label style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ whiteSpace: "nowrap" }}>{label}</span>
        <input value={value} maxLength={20} placeholder={placeholder} disabled={busy} onChange={(e) => onChange(e.target.value)} autoComplete="off" style={{ ...field, width: 170 }} />
      </label>
      {isForeign(value) && <button className="btn btn-primary" style={pill} disabled={busy}>{busy ? (ko ? "바꾸는 중" : "Converting") : ko ? "한글로 바꾸기" : "Convert to Hangul"}</button>}
      <span role="status" style={{ color: "var(--red)" }}>{said}</span>
    </form>
  );
}
