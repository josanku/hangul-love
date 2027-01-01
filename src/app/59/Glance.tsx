"use client";

import { useState } from "react";
import { useLang } from "@/lib/i18n";
import { L } from "./letters";

const C = [..."ㅇㅎㅅㅈㅊㅁㅂㅍㄴㄷㅌㄹㄱㅋ"], V = [..."ㆍㅣㅡㅗㅏㅜㅓㅛㅑㅠㅕ"]; // the order of the book's chart
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ", JUNG = "ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const join = (c: string, v: string) => v === "ㆍ"
  ? String.fromCharCode(0x1100 + CHO.indexOf(c), 0x119e)
  : String.fromCharCode(0xac00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28);
const first = (c: string) => (c === "ㅇ" ? "" : c === "ㄹ" ? "r" : L[c].r);
const cell = { minWidth: 46, height: 44, padding: 0, textAlign: "center", border: "1px solid #fff" } as const;

/** The book's chart at a glance: pick a row and a column, read where they meet. */
export default function Glance() {
  const { tt } = useLang();
  const [[c, v], pick] = useState(["ㅁ", "ㅣ"]);
  return (
    <>
      <p aria-live="polite" dir="ltr" style={{ margin: "0 0 12px", fontSize: "1.25rem", fontWeight: 700 }}>
        <span className="jamo">{c}</span>{first(c) && ` ${first(c)}`} + <span className="jamo">{v}</span> {L[v].r} = <span className="serif" style={{ fontSize: "1.9rem", color: "var(--accent)" }}>{join(c, v)}</span> {first(c) + L[v].r}
      </p>
      <div dir="ltr" tabIndex={0} role="region" aria-label={tt("한눈표", "The chart at a glance")} style={{ overflowX: "auto", borderRadius: 12, border: "1px solid var(--line)", background: "#fff", color: "#111" }}>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <td style={{ ...cell, position: "sticky", left: 0, background: "#8db2dc" }} />
              {V.map((x) => <th key={x} scope="col" style={{ ...cell, height: 58, background: x === v ? "#7fb35f" : "#c3e9bf" }}><span className="jamo" style={{ display: "block", fontSize: "1.3rem", lineHeight: 1.2 }}>{x}</span><span lang="en" style={{ fontWeight: 400, fontSize: "0.85rem" }}>{L[x].r}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {C.map((y, i) => (
              <tr key={y}>
                <th scope="row" style={{ ...cell, minWidth: 62, position: "sticky", left: 0, background: y === c ? "#5b93d3" : "#8db2dc", whiteSpace: "nowrap" }}><span className="jamo" style={{ fontSize: "1.3rem" }}>{y}</span> <span lang="en" style={{ fontWeight: 400, fontSize: "0.85rem" }}>{first(y) || "–"}</span></th>
                {V.map((x) => {
                  const on = x === v && y === c;
                  return (
                    <td key={x} style={{ ...cell, background: on ? "#ffd84d" : x === v || y === c ? "#fff0b8" : i % 2 ? "#e9ebf5" : "#cfd4ea" }}>
                      <button type="button" aria-pressed={on} onClick={() => pick([y, x])} className="serif" style={{ width: "100%", height: "100%", border: 0, background: "none", color: "#111", fontSize: "1.5rem", fontWeight: 700, cursor: "pointer" }}>{join(y, x)}</button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
